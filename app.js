
var cricketerData = [
    {
        Image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOybCxYO2Bwl2FrGJzoqmzhnyp5KTAMNthOQ&s",
        fullName:"Chris Gayle",
        Profession:"Cricketer",
        bio:"Christopher Henry Gayle OD is a Jamaican cricketer who has played international cricket for the West Indies from 1999 to 2021. Gayle is widely regarded as the greatest Twenty20 batsman in the history of Cricket."
    },
    {
        Image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn4UxNcUZcnvweBynwgg-tY3y0W60yX3EqDQ&s",
        fullName:"Kieron Pollard",
        Profession:"Cricketer",
        bio:"Kieron Adrian Pollard is a Trinidadian cricketer, who captained the West Indies cricket team in limited overs cricket. He used to play in various T20 leagues around the globe as an all-rounder. He also used to captain MI Cape Town, MI Emirates and MI New York in the SA20, ILT20 and MLC respectively"
    },
    {
        Image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8MNUNRb8rAMp5RbYcWhtAhCFCy4YkHTU6jQ&s",
        fullName:"Virat Kohli",
        Profession:"Cricketer",
        bio:"Virat Kohli is an Indian international cricketer and the former captain of the Indian national cricket team. He is a right-handed batsman and an occasional medium-pace bowler. He currently represents Royal Challengers Bengaluru in the IPL and Delhi in domestic cricket"
    },
    {
        Image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNDVRwgeTdVAm-OoZ7L2hpvqLR8sb5eMG4Jg&s",
        fullName:"Babar Azam",
        Profession:"Cricketer",
        bio:"Mohammad Babar Azam is a Pakistani international cricketer and a former captain of the Pakistan national team in all three formats of the game. A right-handed top-order batter, he captains Peshawar Zalmi in the Pakistan Super League. He remains the only captain to take Pakistan to the number 1 ODI team rankings"
    },
    {
        Image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2S51ThXzCZhchT3PwcROm1AEtpJ6oRnFjaA&s",
        fullName:"Dale Steyn",
        Profession:"Cricketer",
        bio:"Dale Willem Steyn is a South African former professional cricketer who played for the South African cricket team. He is regarded by many as the greatest fast bowler of his era."
    }
]

var count = 0;

function showData(index){
    var image = document.getElementById("image");
    var name = document.getElementById("name");
    var Profession = document.getElementById("Profession");
    var bio = document.getElementById("bio");

    image.src = cricketerData[index].Image;
    name.textContent = cricketerData[index].fullName;
    Profession.textContent = cricketerData[index].Profession;
    bio.textContent = cricketerData[index].bio;
}

function nextHandler(){
    if(count>=cricketerData.length -1){
        count = 0
    }else{
        count++
    }
    showData(count)
}

function previousHandler(){
    if(count <= 0){
        count = cricketerData.length - 1;
    }else{
        count--;
    }
    showData(count);
}