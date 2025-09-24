/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Matheus
 * Created on: Sep 2025
 * This program Shows the temperature 
*/

let CurrentTemperature: number = input.temperature()

basic.clearScreen()
basic.showIcon(IconNames.Happy)

// Shows real life temperature

input.onButtonPressed(Button.A, function () {
    CurrentTemperature = input.temperature()
    basic.showString('The temperature is:' + (CurrentTemperature).toString() + 'C')
})
