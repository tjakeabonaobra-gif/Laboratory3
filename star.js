function showStars(base = 1)
{
    const rows = base + 2;
    for (let x = 1; x <= rows; x++){
        let stars = ' ';
        for (let y = 1; y < x; y++){
            stars += '*';
        }
        console.log(stars);
    }


}

console.log(showStars);