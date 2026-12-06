const firebaseConfig = {
    apiKey: "AIzaSyCX4UhLl9zidgM2efs7YEu8f0AwTfWDPnU",
    authDomain: "project2-809d8.firebaseapp.com",
    projectId: "project2-809d8",
    storageBucket: "project2-809d8.firebasestorage.app",
    messagingSenderId: "811476753613",
    appId: "1:811476753613:web:b327cb5240ea407b419d84"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

const small = document.getElementById('small');
const medium = document.getElementById('medium');
const large = document.getElementById('large');
const energy_caption = document.getElementById('energy_caption');
const task_title = document.getElementById('task_title');
const category_select = document.getElementById('category_select');
const task_desc = document.getElementById('task_desc');
const number_tasks = document.getElementById('number_tasks');

let energy = null;
let category_amount = null;

document.getElementById('energy_submit').addEventListener('click', function () {
    if (small.checked) {
        energy = 250;
        console.log(`Energy amount associated with small: ${energy}`)
    } else if (medium.checked) {
        energy_caption.textContent = `You picked the medium chargebar`
        energy = 500;
        console.log(`Energy amount associated with medium: ${energy}`)
    } else if (large.checked) {
        energy_caption.textContent = `You picked the large chargebar`
        energy = 750;
        console.log(`Energy amount associated with large: ${energy}`)
    }
    energy_caption.textContent = `Current amount of energy: ${energy}`;
});


const task_submit = document.getElementById('task_submit');
task_submit.addEventListener('submit', ()=>{
    event.preventDefault();
});

task_submit.addEventListener('click', async function (event) {
    if (energy === null){
        alert(`Select an energy bar first please!`);
    } else if (task_title.value == '') {
        alert(`Please enter a title`);
    } else if (task_desc.value == '') {
        alert(`Please enter a description`);
    } else {
        console.log(`You entered the title '${task_title.value}', selected category '${category_select.value}', and description '${task_desc.value}'`);
        if (category_select.value == 'Food') {
            category_amount = 25;
            console.log(category_amount);
        } else if (category_select.value == `Entertainment`){
            category_amount = 50;
            console.log(category_amount);
        } else if (category_select.value == `Travel`){
            category_amount = 75;
            console.log(category_amount);
        } else if (category_select.value == `Service`){
            category_amount = 75;
            console.log(category_amount);
        } else if (category_select.value == `Errands`){
            category_amount = 50;
            console.log(category_amount);
        }
        if (category_amount <= energy){
            console.log(`This task will be saved, there is enough energy left`);
            energy -= category_amount;
            console.log(`Energy left: ${energy}`);
        } else {
            console.log(`You do not have enough energy for this task, please choose a less extensive task or remove other tasks first`);
        }
    }
    /* try {
        const docRef = await db.collection('tasks').add({
            
        });
        alert('Your data saved successfully');
    } catch (error) {
        console.error("Firebase error:", error);
        alert("Could not save your data.");
    } */
});