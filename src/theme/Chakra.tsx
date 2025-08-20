import { ChakraProvider, extendTheme, type ThemeConfig } from '@chakra-ui/react'
import type { PropsWithChildren } from 'react'

const config: ThemeConfig = {
  initialColorMode: 'system',
  useSystemColorMode: true,
}

const theme = extendTheme({ config })

export const ThemeProvider = ({ children }: PropsWithChildren) => (
  <ChakraProvider theme={theme}>{children}</ChakraProvider>
)
