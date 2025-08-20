import {
  Box,
  Button,
  Grid,
  GridItem,
  Image,
  Text,
  Badge,
  Spinner,
  Alert,
  VStack,
  HStack,
  Stack,
} from '@chakra-ui/react'
import { AlertIcon } from '@chakra-ui/icons'
import { useAppStore } from '../store'
import { useShallow } from 'zustand/react/shallow'

export const BookList = () => {
  const {
    books,
    status,
    error,
    favoriteIds,
    toggleFavorite,
    addToCart,
    compactMode,
    showOnlyFavorites,
  } = useAppStore(
    useShallow((s) => ({
      books: s.books,
      status: s.status,
      error: s.error,
      favoriteIds: s.favoriteIds,
      toggleFavorite: s.toggleFavorite,
      addToCart: s.addToCart,
      compactMode: s.compactMode,
      showOnlyFavorites: s.showOnlyFavorites,
    })),
  )

  const filtered = showOnlyFavorites ? books.filter((b) => favoriteIds.includes(b.id)) : books

  if (status === 'loading') {
    return (
      <VStack py={8}>
        <Spinner size="lg" />
        <Text>Загружаем книги...</Text>
      </VStack>
    )
  }

  if (status === 'error') {
    return (
      <Alert status="error">
        <AlertIcon />
        {error || 'Ошибка загрузки'}
      </Alert>
    )
  }

  if (!filtered.length) {
    return (
      <Box color="gray.500" py={8}>
        Ничего не найдено. Введите запрос и нажмите поиск.
      </Box>
    )
  }

  return (
    <Grid templateColumns="repeat(auto-fill, minmax(320px, 1fr))" gap={4}>
      {filtered.map((book) => {
        const fav = favoriteIds.includes(book.id)
        return (
          <GridItem
            key={book.id}
            borderWidth="1px"
            borderRadius="md"
            p={3}
            display="flex"
            gap={3}
            alignItems="flex-start"
            overflow="hidden"
          >
            {!compactMode && (
              <Image
                src={book.coverUrl}
                alt={book.title}
                boxSize="72px"
                objectFit="cover"
                borderRadius="md"
                flexShrink={0}
              />
            )}

            <Box flex="1" minW={0}>
              <HStack justify="space-between" align="start">
                <Text fontWeight="bold" noOfLines={2} wordBreak="break-word">
                  {book.title}
                </Text>
                {fav && <Badge colorScheme="yellow">★</Badge>}
              </HStack>

              <Text fontSize="sm" color="gray.600" noOfLines={1} wordBreak="break-word">
                {book.author}
              </Text>

              {/* Низ карточки адаптивно: колонкой на узких, строкой на широких */}
              <Stack
                mt={2}
                direction={{ base: 'column', sm: 'row' }}
                spacing={2}
                align={{ base: 'stretch', sm: 'center' }}
                justify="space-between"
              >
                <Badge colorScheme="green" w="fit-content">
                  {book.price} $
                </Badge>

                {/* Группа кнопок может переноситься */}
                <HStack spacing={2} justify="flex-end" flexWrap="wrap">
                  <Button size="sm" onClick={() => addToCart(book)} colorScheme="blue">
                    В корзину
                  </Button>
                  <Button
                    size="sm"
                    variant={fav ? 'solid' : 'outline'}
                    colorScheme="yellow"
                    onClick={() => toggleFavorite(book.id)}
                  >
                    {fav ? 'Убрать' : 'В избранное'}
                  </Button>
                </HStack>
              </Stack>
            </Box>
          </GridItem>
        )
      })}
    </Grid>
  )
}
