// a
const name = prompt('Введите имя')
const dateof = prompt('Введите год рождения')
const date = prompt('Введите нынешний год')

function settings(name,dateof,date) {
    const age = date -= dateof
    return name + ', Ваш возраст ' + age

}

console.log(settings(name,dateof,date));




// b

const pr = +prompt('Введите количество примеров')


function randomOperator() {
    const operators = ['+', '-', '*', '/']
    const randomOp = Math.floor(Math.random() * operators.length)
    return operators[randomOp]
}

function number1() {
    return Math.floor(Math.random() * 20)
}   
function number2() {
    return Math.floor(Math.random() * 15)
}   


for(let i = 0; i < pr;i++) {
    let n1 = number1()
    let n2 = number2()
    let rO = randomOperator()
    let primer = +prompt(n1 + rO + n2 )
    let answer = primer == (n1 + rO + n2) ? 'Верно' : 'Не верно'
    console.log(n1 + rO + n2 + ' = ' + (n1 + n2) + ' Ваш ответ ' + primer + ', ' + answer);
}



















