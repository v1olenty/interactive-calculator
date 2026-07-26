const firstInput = document.getElementById("firstNumber")
const secondInput = document.getElementById("secondNumber")
const result = document.getElementById("result")

function sum(a, b) {
    return a + b
}

function difference(a, b) {
    return a - b
}

function product(a, b) {
    return a * b
}

function division(a, b) {
    return a / b
}

function getNumbers() {
    const firstValue = firstInput.value.trim()
    const secondValue = secondInput.value.trim()
    const firstNumber = Number(firstValue)
    const secondNumber = Number(secondValue)

    if (
        firstValue === "" ||
        secondValue === "" ||
        isNaN(firstNumber) ||
        isNaN(secondNumber)
    ) {
        result.textContent = "Ошибка: введите числа"
        return null
    }

    return [firstNumber, secondNumber]
}

function calculate(operation) {
    const numbers = getNumbers()

    if (numbers === null) {
        return
    }

    if (operation === division && numbers[1] === 0) {
        result.textContent = "Ошибка: на ноль делить нельзя"
        return
    }

    result.textContent = operation(numbers[0], numbers[1])
}

document.getElementById("sum").addEventListener("click", function () {
    calculate(sum)
})

document.getElementById("difference").addEventListener("click", function () {
    calculate(difference)
})

document.getElementById("product").addEventListener("click", function () {
    calculate(product)
})

document.getElementById("division").addEventListener("click", function () {
    calculate(division)
})
