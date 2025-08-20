import {
  Box,
  Heading,
  VStack,
  HStack,
  Text,
  IconButton,
  Button,
  Divider,
  Badge,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
} from '@chakra-ui/react'
import { DeleteIcon } from '@chakra-ui/icons'
import { useAppStore } from '../store'
import { useShallow } from 'zustand/react/shallow'

export const Cart = () => {
  const { cartItems, changeQty, removeFromCart, clearCart, totalCount, totalPrice } = useAppStore(
    useShallow((s) => ({
      cartItems: s.cartItems,
      changeQty: s.changeQty,
      removeFromCart: s.removeFromCart,
      clearCart: s.clearCart,
      totalCount: s.cartTotalCount(),
      totalPrice: s.cartTotalPrice(),
    })),
  )

  const items = Object.values(cartItems)

  return (
    <Box borderLeft="1px solid" borderColor="gray.200" pl={4}>
      <HStack justify="space-between" mb={3}>
        <Heading size="md">Корзина</Heading>
        {items.length > 0 && (
          <Button size="sm" variant="outline" onClick={clearCart}>
            Очистить
          </Button>
        )}
      </HStack>

      <VStack align="stretch" spacing={3}>
        {items.length === 0 ? (
          <Text color="gray.500">Корзина пуста</Text>
        ) : (
          items.map((it) => (
            <Box key={it.id} borderWidth="1px" borderRadius="md" p={3}>
              <HStack justify="space-between" align="start">
                <Box>
                  <Text fontWeight="bold">{it.title}</Text>
                  <Badge colorScheme="green" mt={1}>
                    {it.price} $
                  </Badge>
                </Box>
                <HStack>
                  <NumberInput
                    size="sm"
                    value={it.qty}
                    min={1}
                    onChange={(_, val) => changeQty(it.id, Number.isFinite(val) ? val : 1)}
                    w="90px"
                  >
                    <NumberInputField />
                    <NumberInputStepper>
                      <NumberIncrementStepper />
                      <NumberDecrementStepper />
                    </NumberInputStepper>
                  </NumberInput>
                  <IconButton
                    aria-label="remove"
                    icon={<DeleteIcon />}
                    size="sm"
                    colorScheme="red"
                    variant="outline"
                    onClick={() => removeFromCart(it.id)}
                  />
                </HStack>
              </HStack>
            </Box>
          ))
        )}
      </VStack>

      <Divider my={4} />
      <HStack justify="space-between">
        <Text color="gray.600">Позиций: {totalCount}</Text>
        <Heading size="sm">Итого: {totalPrice} $</Heading>
      </HStack>
    </Box>
  )
}
