import { Box, Container, Flex } from '@chakra-ui/react'
import { Header } from './components/Header'
import { BookList } from './components/BookList'
import { Cart } from './components/Cart'

const App = () => {
  return (
    <Box>
      <Header />
      <Container maxW="7xl">
        <Flex gap={6}>
          <Box flex="3">
            <BookList />
          </Box>
          <Box flex="1" minW="300px">
            <Cart />
          </Box>
        </Flex>
      </Container>
    </Box>
  )
}

export default App
