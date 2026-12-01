import {
  Body,
  ForbiddenException,
  Controller,
  Get,
  Patch,
  Post,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import { Role } from "@prisma/client";
import { Response } from "express";
import { AuthGuard } from "@nestjs/passport";
import { AuthService } from "./auth.service";
import { RegisterDto } from "./dto/register.dto";
import { SetupAdminDto } from "./dto/setup-admin.dto";
import { LoginDto } from "./dto/login.dto";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { JwtAuthGuard } from "../common/guards/jwt.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { Roles } from "../common/decorators/roles.decorator";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { UsersService } from "../users/users.service";

@Controller("auth")
export class AuthController {
  constructor(
    private auth: AuthService,
    private users: UsersService,
  ) {}

  // POST /api/auth/register  public signup is closed. Clients no longer have
  // accounts; they send an enquiry and the team handles the booking. Staff and
  // admins are created by SUPER_ADMIN via /auth/create-staff, /employees, /agents.
  @Post("register")
  register(@Body() _dto: RegisterDto) {
    throw new ForbiddenException(
      "Public sign-up is disabled. Please send us an enquiry from the contact page.",
    );
  }

  // POST /api/auth/login
  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  // POST /api/auth/exchange  one-time exchange of an OAuth callback code for tokens
  @Post("exchange")
  exchange(@Body() body: { code: string }) {
    return this.auth.exchangeCode(body.code);
  }

  // POST /api/auth/refresh  exchange refresh token for new access token
  @Post("refresh")
  refresh(@Body() body: { refreshToken: string }) {
    return this.auth.refreshTokens(body.refreshToken);
  }

  // POST /api/auth/create-staff  SUPER_ADMIN only, creates STUDIO_MANAGER accounts
  @Post("create-staff")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("SUPER_ADMIN")
  createStaff(@Body() dto: RegisterDto) {
    // Only STUDIO_MANAGER allowed via this route
    dto.role = Role.STUDIO_MANAGER;
    return this.auth.register(dto);
  }

  // GET /api/auth/managers  SUPER_ADMIN only, lists all Studio Managers
  @Get("managers")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("SUPER_ADMIN")
  getManagers() {
    return this.users.findManagers();
  }

  // POST /api/auth/setup-admin  one-time only, creates first SUPER_ADMIN if none exists.
  // Requires SETUP_SECRET (set in server env) so a random visitor can't claim it first.
  @Post("setup-admin")
  setupAdmin(@Body() dto: SetupAdminDto) {
    return this.auth.setupAdmin(dto);
  }

  // POST /api/auth/forgot-password
  @Post("forgot-password")
  forgotPassword(@Body() body: { email: string }) {
    return this.auth.forgotPassword(body.email).then(() => ({
      message: "If that email is registered, a reset link has been sent.",
    }));
  }

  // POST /api/auth/reset-password
  @Post("reset-password")
  resetPassword(@Body() body: { token: string; password: string }) {
    return this.auth.resetPassword(body.token, body.password).then(() => ({
      message: "Password updated successfully.",
    }));
  }

  // GET /api/auth/me   returns full profile for logged-in user
  @Get("me")
  @UseGuards(JwtAuthGuard)
  async getMe(@CurrentUser() user: any) {
    const fresh = await this.users.findById(user.id);
    if (!fresh) return user;
    return {
      id: fresh.id,
      name: fresh.name,
      email: fresh.email,
      phone: fresh.phone,
      role: fresh.role,
      avatarUrl: (fresh as any).avatarUrl ?? null,
      createdAt: fresh.createdAt,
      hasPassword: !!fresh.password,
    };
  }

  // PATCH /api/auth/profile  update name / phone
  @Patch("profile")
  @UseGuards(JwtAuthGuard)
  updateProfile(@CurrentUser() user: any, @Body() body: UpdateProfileDto) {
    return this.users.updateProfile(user.id, body);
  }

  // POST /api/auth/change-password
  @Post("change-password")
  @UseGuards(JwtAuthGuard)
  changePassword(
    @CurrentUser() user: any,
    @Body() body: { currentPassword: string; newPassword: string },
  ) {
    return this.users.changePassword(
      user.id,
      body.currentPassword,
      body.newPassword,
    );
  }

  // POST /api/auth/profile/avatar  accepts base64 data URL, uploads to Cloudinary
  @Post("profile/avatar")
  @UseGuards(JwtAuthGuard)
  uploadAvatar(@CurrentUser() user: any, @Body() body: { file: string }) {
    return this.users.uploadAvatar(user.id, body.file);
  }
}
