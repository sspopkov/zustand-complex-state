import {
  Box,
  Flex,
  Heading,
  Input,
  IconButton,
  Tooltip,
  Spacer,
  Switch,
  FormControl,
  FormLabel,
} from '@chakra-ui/react'
import { SearchIcon, StarIcon } from '@chakra-ui/icons'
import { useCallback, useState } from 'react'
import { useAppStore } from '../store'

export const Header = () => {
  const [localQuery, setLocalQuery] = useState('')
  const setQuery = useAppStore((s) => s.setQuery)
  const fetchBooks = useAppStore((s) => s.fetchBooks)
  const compactMode = useAppStore((s) => s.compactMode)
  const toggleCompactMode = useAppStore((s) => s.toggleCompactMode)
  const showOnlyFavorites = useAppStore((s) => s.showOnlyFavorites)
  const toggleShowOnlyFavorites = useAppStore((s) => s.toggleShowOnlyFavorites)

  const onSearch = useCallback(async () => {
    setQuery(localQuery)
    await fetchBooks()
  }, [localQuery, setQuery, fetchBooks])

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') void onSearch()
    },
    [onSearch],
  )

  return (
    <Box p={4} borderBottom="1px solid" borderColor="gray.200" mb={4}>
      <Flex align="center" gap={3}>
        <Heading size="md">Bookshelf</Heading>
        <Input
          placeholder="Введите запрос (например, Tolkien)"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          onKeyDown={onKeyDown}
          maxW="420px"
        />
        <Tooltip label="Искать">
          <IconButton aria-label="search" icon={<SearchIcon />} onClick={onSearch} />
        </Tooltip>
        <Spacer />
        <FormControl display="flex" alignItems="center" w="auto">
          <FormLabel htmlFor="compact" mb="0" fontSize="sm">
            Компактно
          </FormLabel>
          <Switch id="compact" isChecked={compactMode} onChange={toggleCompactMode} />
        </FormControl>
        <FormControl display="flex" alignItems="center" w="auto">
          <FormLabel htmlFor="fav" mb="0" fontSize="sm">
            Только избранные
          </FormLabel>
          <Switch
            id="fav"
            isChecked={showOnlyFavorites}
            onChange={toggleShowOnlyFavorites}
            colorScheme="yellow"
          />
        </FormControl>
        <Tooltip label="Избранные">
          <IconButton
            aria-label="favorites"
            icon={<StarIcon color="yellow.400" />}
            variant="ghost"
          />
        </Tooltip>
      </Flex>
    </Box>
  )
}
