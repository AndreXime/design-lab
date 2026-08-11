export function techniqueDocsParameters(demoSource: string) {
  return {
    layout: 'fullscreen' as const,
    docs: {
      source: {
        code: demoSource,
        language: 'tsx',
      },
    },
  }
}
