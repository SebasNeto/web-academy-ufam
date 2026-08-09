const {
  firstName,
  checkStockAvailability,
  calculateTotalPrice,
} = require('./validacoes')

describe('firstName', () => {
  it('deve retornar o primeiro nome de um nome completo', () => {
    expect(firstName('Maria da Silva')).toBe('Maria')
  })

  it('deve retornar o próprio nome quando não houver sobrenome', () => {
    expect(firstName('João')).toBe('João')
  })

  it('deve ignorar espaços extras antes, depois e entre os nomes', () => {
    expect(firstName('  Ana   Maria  ')).toBe('Ana')
  })

  it('deve retornar uma string vazia quando o nome estiver vazio', () => {
    expect(firstName('')).toBe('')
  })
})

describe('checkStockAvailability', () => {
  it('deve retornar true quando a quantidade solicitada for menor que o estoque', () => {
    expect(checkStockAvailability('laptop', 5)).toBe(true)
  })

  it('deve retornar true quando a quantidade solicitada for igual ao estoque', () => {
    expect(checkStockAvailability('headphone', 5)).toBe(true)
  })

  it('deve retornar false quando a quantidade solicitada for maior que o estoque', () => {
    expect(checkStockAvailability('laptop', 11)).toBe(false)
  })

  it('deve retornar false quando o produto estiver sem estoque', () => {
    expect(checkStockAvailability('book', 1)).toBe(false)
  })

  it('deve retornar false para um tipo de produto inexistente', () => {
    expect(checkStockAvailability('monitor', 1)).toBe(false)
  })

  it('deve retornar false para quantidade igual a zero', () => {
    expect(checkStockAvailability('laptop', 0)).toBe(false)
  })

  it('deve retornar false para quantidade negativa', () => {
    expect(checkStockAvailability('laptop', -1)).toBe(false)
  })

  it('deve retornar false para quantidade fracionada', () => {
    expect(checkStockAvailability('laptop', 1.5)).toBe(false)
  })
})

describe('calculateTotalPrice', () => {
  it('deve retornar zero para uma lista vazia', () => {
    expect(calculateTotalPrice([])).toBe(0)
  })

  it('deve multiplicar o preço pela quantidade de um produto', () => {
    const products = [{ name: 'Produto 1', price: 10, quantity: 2 }]

    expect(calculateTotalPrice(products)).toBe(20)
  })

  it('deve somar o preço total de vários produtos', () => {
    const products = [
      { name: 'Produto 1', price: 10, quantity: 2 },
      { name: 'Produto 2', price: 15, quantity: 2 },
      { name: 'Produto 3', price: 20, quantity: 1 },
    ]

    expect(calculateTotalPrice(products)).toBe(70)
  })

  it('deve considerar produtos com quantidade zero sem alterar o total', () => {
    const products = [
      { name: 'Produto 1', price: 100, quantity: 0 },
      { name: 'Produto 2', price: 25, quantity: 2 },
    ]

    expect(calculateTotalPrice(products)).toBe(50)
  })

  it('deve calcular corretamente valores decimais', () => {
    const products = [
      { name: 'Produto 1', price: 10.5, quantity: 2 },
      { name: 'Produto 2', price: 4.25, quantity: 1 },
    ]

    expect(calculateTotalPrice(products)).toBeCloseTo(25.25)
  })
})
