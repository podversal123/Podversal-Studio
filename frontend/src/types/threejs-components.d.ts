declare module "threejs-components/build/cursors/tubes1.min.js" {
  interface TubesApp {
    tubes: {
      setColors: (colors: string[]) => void
      setLightsColors: (colors: string[]) => void
    }
    dispose?: () => void
  }
  const TubesCursor: (
    canvas: HTMLCanvasElement,
    options?: Record<string, unknown>,
  ) => TubesApp
  export default TubesCursor
}
