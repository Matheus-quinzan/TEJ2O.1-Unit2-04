/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Matheus
 * Created on: Sep 2025
 * This program Shows the temperature 
*/

let currentTemp: number = input.temperature()

basic.clearScreen()
basic.showIcon(IconNames.Happy)

// Shows real life temperature

input.onButtonPressed(Button.A, function () {
    currentTemp = input.temperature()
    basic.showString('The temperature is:' + (currentTemp).toString() + 'C')
})
