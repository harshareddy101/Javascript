const getImage = async () => {
    let display = document.getElementById("display");
    try {
        const res = await fetch(" https://api.thecatapi.com/v1/images/search");
        const data = await res.json();
        display.src = data[0].url;
    } catch (err) {
        console.log(err.name);
    }
}