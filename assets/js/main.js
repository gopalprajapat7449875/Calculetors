//------------------------------------------Simple Interest Calculator--------------------------------//

let button = document.getElementById('result')

button.addEventListener('click', () => {

    if (button.innerHTML == 'Calculate') {

        let principal = document.getElementById('amount').value;
        let intrestrate = document.getElementById('intrestrate').value
        let time = document.getElementById('time').value

        if (principal == '') {

            let pri = document.getElementById('amount')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `
            pri.style.margin = '0px 0px 2px 0px'

        }

        if (intrestrate == '') {

            let pri = document.getElementById('intrestrate')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `
            pri.style.margin = '0px 0px 2px 0px'


        }

        if (time == '') {

            let pri = document.getElementById('time')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `
            pri.style.margin = '0px 0px 2px 0px'


        }

        if (principal !== '') {

            let pri = document.getElementById('amount')

            pri.nextElementSibling.innerHTML = ``
            pri.style.margin = '0px 0px 20px 0px'

        }

        if (intrestrate !== '') {

            let pri = document.getElementById('intrestrate')

            pri.nextElementSibling.innerHTML = ``
            pri.style.margin = '0px 0px 20px 0px'


        }

        if (time !== '') {

            let pri = document.getElementById('time')

            pri.nextElementSibling.innerHTML = ``
            pri.style.margin = '0px 0px 20px 0px'


        }


        if (principal !== '' && intrestrate !== '' && time !== '') {
            let intrest = (principal * intrestrate * time) / 100

            let total = (parseInt(principal) + parseInt(intrest))

            document.getElementById('Interest').innerHTML = '₹' + intrest;

            document.getElementById('total').innerHTML = '₹' + total;

            document.getElementById('result').innerHTML = 'Reset'

            document.getElementById('result').style.backgroundColor = 'red'

        }

    }



    else if (button.innerHTML == 'Reset') {

        document.getElementById('amount').value = '';
        document.getElementById('intrestrate').value = '';
        document.getElementById('time').value = '';

        document.getElementById('Interest').innerHTML = '₹ 0';

        document.getElementById('total').innerHTML = '₹ 0';

        document.getElementById('result').innerHTML = 'Calculate'

        document.getElementById('result').style.backgroundColor = '#4facfe'

    }

})

//---------------------------------------------BMIcal--------------------------------------------//

document.getElementById('calcBtn').addEventListener('click', () => {

    if (document.getElementById('calcBtn').innerHTML == 'Calculate') {

        let height = document.getElementById('height').value;
        let weight = document.getElementById('weight').value

        if (height == '') {

            let pri = document.getElementById('height')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `

        }

        if (weight == '') {

            let pri = document.getElementById('weight')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `

        }



        if (height !== '') {

            let pri = document.getElementById('height')

            pri.nextElementSibling.innerHTML = ``

        }

        if (weight !== '') {

            let pri = document.getElementById('weight')

            pri.nextElementSibling.innerHTML = ``

        }


        if (height !== '' && weight !== '') {
            let heightsquer = height * height
            let BMI = ((weight / heightsquer) * 10000).toFixed(1)

            document.getElementById('bmi').innerHTML = BMI;

            if (BMI < 18.5) {
                document.getElementById('category').innerHTML = "Underweight";
            }
            if (BMI >= 18.5 && BMI <= 24.9) {
                document.getElementById('category').innerHTML = "Normal Weight (Healthy)";
            }
            if (BMI >= 25 && BMI <= 29.9) {
                document.getElementById('category').innerHTML = "Overweight";
            }
            if (BMI >= 30) {
                document.getElementById('category').innerHTML = "Obesity";
            }

            document.getElementById('calcBtn').innerHTML = 'Reset'

            document.getElementById('calcBtn').style.backgroundColor = 'red'

        }

    }



    else if (document.getElementById('calcBtn').innerHTML == 'Reset') {

        document.getElementById('height').value = '';
        document.getElementById('weight').value = '';

        document.getElementById('bmi').innerHTML = 0;
        document.getElementById('category').innerHTML = '—';


        document.getElementById('calcBtn').innerHTML = 'Calculate'

        document.getElementById('calcBtn').style.backgroundColor = '#4facfe'

    }

})

//------------------------------------------------------Caloriecal-------------------------------------------//

document.getElementById('calculate').addEventListener('click', () => {

    if (document.getElementById('calculate').innerHTML == 'Calculate') {

        let age = document.getElementById('age').value;
        let gender = document.getElementById('gender').value
        let weight = document.getElementById('weightcal').value
        let height = document.getElementById('heightcal').value
        let activity = document.getElementById('activity').value

        if (age == '') {

            let pri = document.getElementById('age')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `

        }

        if (gender == '') {

            let pri = document.getElementById('gender')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `

        }

        if (weight == '') {

            let pri = document.getElementById('weightcal')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `

        }
        if (height == '') {

            let pri = document.getElementById('heightcal')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `

        }
        if (activity == '') {

            let pri = document.getElementById('activity')

            pri.nextElementSibling.innerHTML = `Please Fill ${pri.name} `

        }

        if (activity !== '') {

            let pri = document.getElementById('activity')

            pri.nextElementSibling.innerHTML = ``

        }

        if (weight !== '') {

            let pri = document.getElementById('weightcal')

            pri.nextElementSibling.innerHTML = ``

        }

        if (height !== '') {

            let pri = document.getElementById('heightcal')

            pri.nextElementSibling.innerHTML = ``

        }
        if (age !== '') {

            let pri = document.getElementById('age')

            pri.nextElementSibling.innerHTML = ``

        }
        if (gender !== '') {

            let pri = document.getElementById('gender')

            pri.nextElementSibling.innerHTML = ``

        }

        if (gender !== '' && age !== '' && weight !== '' && height !== '' && activity !== '') {

            console.log(gender);

            let BMR;

            if (gender == 'male') {

                BMR = (10 * weight) + (6.25 * height) - (5 * age) + 5

            }
            else if (gender == 'female') {

                BMR = (10 * weight) + (6.25 * height) - (5 * age) - 161

            }

            let calorie = Math.ceil(BMR * activity);

            document.getElementById('calories').innerHTML = calorie;

            document.getElementById('calculate').innerHTML = 'Reset'

            document.getElementById('calculate').style.backgroundColor = 'red'

        }

    }



    else if (document.getElementById('calculate').innerHTML == 'Reset') {

        document.getElementById('age').value = '';
        document.getElementById('heightcal').value = '';
        document.getElementById('weightcal').value = '';
        document.getElementById('gender').value = '';
        document.getElementById('activity').value = '';
        document.getElementById('calories').innerHTML = 0;

        document.getElementById('calculate').innerHTML = 'Calculate'

        document.getElementById('calculate').style.backgroundColor = '#4facfe'

    }

}) 