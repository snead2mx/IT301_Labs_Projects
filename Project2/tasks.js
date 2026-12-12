// Initialize database
const firebaseConfig = {
    apiKey: 'AIzaSyCX4UhLl9zidgM2efs7YEu8f0AwTfWDPnU',
    authDomain: 'project2-809d8.firebaseapp.com',
    projectId: 'project2-809d8',
    storageBucket: 'project2-809d8.firebasestorage.app',
    messagingSenderId: '811476753613',
    appId: '1:811476753613:web:b327cb5240ea407b419d84'
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// All constant variables for adjusting energy levels or submitting tasks
const small = document.getElementById('small');
const medium = document.getElementById('medium');
const large = document.getElementById('large');
const energy_caption = document.getElementById('energy_caption');
const task_title = document.getElementById('task_title');
const category_select = document.getElementById('category_select');
const task_desc = document.getElementById('task_desc');

// Adjusted variables
let energy = null;
let category_amount = null;
let task_number = 0;

// Submit energy level to sync with database
document.getElementById('energy_submit').addEventListener('click', async function () {
    if (small.checked) {
        db.collection('energy_level').doc('current').update({energy: 250});
    } else if (medium.checked) {
        db.collection('energy_level').doc('current').update({energy: 500});
    } else if (large.checked) {
        db.collection('energy_level').doc('current').update({energy: 750});
    }
    const change_energy_size = await db.collection('energy_level').doc('current').get();
    energy = change_energy_size.data().energy;
    energy_caption.textContent = `Current amount of energy: ${energy}`;
});

// Grab the current energy in the case of a refresh since energy always starts as null
document.getElementById('refresh').addEventListener('click', async function () {
    const refresh_energy = await db.collection('energy_level').doc('current').get();
    energy = refresh_energy.data().energy;
    energy_caption.textContent = `Current amount of energy: ${energy}`;
})

// Task submission and how it interacts with the database/energy bar
const task_submit = document.getElementById('task_submit');
task_submit.addEventListener('click', async function () {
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
        } else if (category_select.value == `Entertainment`){
            category_amount = 50;
        } else if (category_select.value == `Travel`){
            category_amount = 75;
        } else if (category_select.value == `Service`){
            category_amount = 75;
        } else if (category_select.value == `Errands`){
            category_amount = 50;
        }
        if (category_amount <= energy){
            console.log(`This task will be saved, there is enough energy left`);
            try {
                const docRef = await db.collection('tasks').add({
                    title: task_title.value,
                    category: category_select.value,
                    description: task_desc.value,
                    energy: category_amount
                });
                alert('Your data saved successfully');
            } catch (error) {
                console.error('Firebase error:', error);
                alert('Could not save your data.');
            }
            energy -= category_amount;
            db.collection('energy_level').doc('current').update({energy: energy});
            energy_caption.textContent = `Current amount of energy: ${energy}`;
        } else {
            alert('You do not have enough energy for this task, please choose a less extensive task or remove other tasks first');
        }
    }
});

// Load saved tasks and delete them, then readd energy
const saved_tasks_secs = document.getElementById('saved_tasks_secs');
const number_tasks = document.getElementById('number_tasks');
let display_tasks = async () => {
    const tasks = await db.collection('tasks').get();
    tasks.forEach(doc => {
        task_number += 1;

        let article = document.createElement('article');
        let title = document.createElement('h3');
        let category_span = document.createElement('span');
        let desc = document.createElement('p');
        let delete_bttn = document.createElement('button');

        title.textContent = doc.data().title;
        category_span.textContent = doc.data().category;
        desc.textContent = doc.data().description;
        delete_bttn.textContent = `Delete this task`;

        article.appendChild(title);
        article.appendChild(category_span);
        article.appendChild(desc);
        article.appendChild(delete_bttn);
        saved_tasks_secs.appendChild(article);

        // The delete function is broken, I am not sure if I can even use a delete command inside the 
        delete_bttn.addEventListener('click', function(){
            if (confirm('Do you want to delete this task?')){
                energy += doc.data().energy;
                // db.collection("tasks").doc().remove();
                if (small.checked){
                    if (energy > 250){
                        console.log(`The energy you will get after deleting this task will be ${energy}, which is greater than 250.`);
                        console.log(`Setting energy to max instead`);
                        db.collection('energy_level').doc('current').update({energy: 250});
                        energy = 250;
                    } else {
                        db.collection('energy_level').doc('current').update({energy: energy});
                    }
                } else if (medium.checked){
                    if (energy > 500){
                        db.collection('energy_level').doc('current').update({energy: 250});
                        energy = 500;
                    } else {
                        db.collection('energy_level').doc('current').update({energy: energy});
                    }
                } else if (large.checked){
                    if (energy > 750){
                        db.collection('energy_level').doc('current').update({energy: 750});
                        energy = 750;
                    } else {
                        db.collection('energy_level').doc('current').update({energy: energy});
                    }
                };
                energy_caption.textContent = `Current amount of energy: ${energy}`;
            }});
        });
    number_tasks.textContent = `${task_number} tasks saved.`
    };

display_tasks();