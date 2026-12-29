/* Application logic */

/* Objects from the frontend */
const start_btn = document.querySelector('.btn');
const load_screen = document.querySelector('.load_screen');
const home_page = document.querySelector('.home');

/* Home objects */
const calc_btn = document.getElementById('calc');
const reset_btn = document.getElementById('reset');
const exit_btn = document.getElementById('exit');

const weight_input = document.querySelector('.weight');
const height_input = document.querySelector('.height');

const bmi_result = document.querySelector('.bmi');
const bmi_class = document.querySelector('.bmi_class');
const bmi_class_box = document.querySelector('.bmi-status');

/* Switch to the Home page */
start_btn.addEventListener('click', () => {
  load_screen.style.display = "none";
  home_page.style.display = "block";
});

/* Exit the home page to load screen */
exit_btn.addEventListener('click', () => {
    load_screen.style.display = "block";
    home_page.style.display = "none";
})

/* Reset Function */
reset_btn.addEventListener('click', () => {
    weight_input.value = ' ';
    height_input.value = ' ';

    bmi_result.textContent = 0;
    bmi_class.textContent = 'None';
    bmi_class.style.color = 'white'
    bmi_class_box.style.backgroundColor = 'hsl(180, 2%, 10%)'
})


/* Getting the input weight and height */
calc_btn.addEventListener('click', () => {
    const weight = weight_input.value;
    const height = height_input.value;

    if (weight && height !== ' ') {
        if (weight > 0 && height > 0) {
            const new_height = height **2
            const bmi = weight / new_height;
            bmi_result.textContent = bmi.toFixed(1);

            if (bmi >= 30.0) {
                bmi_class.textContent = 'Obese';
                bmi_class.style.color = 'black';
                bmi_class_box.style.backgroundColor = 'red';
            } else if (bmi >= 25.0) {
                bmi_class.textContent = 'Over Weight';
                bmi_class.style.color = 'black';
                bmi_class_box.style.backgroundColor = 'orange';
            } else if (bmi >= 18.6) {
                bmi_class.textContent = 'Normal';
                bmi_class.style.color = 'black';
                bmi_class_box.style.backgroundColor = 'greenyellow';
            } else if (bmi <= 18.5) {
                bmi_class.textContent = 'Under Weight';
                bmi_class.style.color = 'black';
                bmi_class_box.style.backgroundColor = 'red';
            }
        } else {
            console.log("Error: Low weight and Height");
        }
    } else {
        console.log("Error no values entered !!!");
    }
})