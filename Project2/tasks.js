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
let energy = null;
document.getElementById('energy_submit').addEventListener('click', function () {
    if (small.checked) {
        energy_caption.textContent = `You picked the small chargebar`;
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
});

/* push.addEventListener('click', async function (event) {
    try {
        const docRef = await db.collection('tasks').add({
            
        });
        alert('Your data saved successfully');
    } catch (error) {
        console.error("Firebase error:", error);
        alert("Could not save your data.");
    }
}); */