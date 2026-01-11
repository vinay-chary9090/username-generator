console.log("Generated Username:")
document.getElementById("Generatebtn").onclick = function () {
    let Name = document.getElementById("NameInput").value.trim();
    let Nick = document.getElementById("NickInput").value.trim();
    let Hobby = document.getElementById("HobbyInput").value.trim();
    let Favourite = document.getElementById("FavouriteInput").value.trim();
    Name = Name.toLowerCase();
    Hobby = Hobby.toLowerCase();
    Nick = Nick.toLowerCase();
    try {
        if (Nick != "" && Name != "") {
            throw "Error: Enter either Name or Nickname, not both.";
        }
        else if (Name == "" && Nick == "") {
            throw "Error: Please enter Name or Nickname.";
        }
        else if (Name != "" && Name.length < 5) {
            throw "Error: Name must be at least 5 characters.";
        }
        else if (Nick != "" && Nick.length < 5) {
            throw "Error: Nickname must be at least 5 characters.";
        }
        else if (Hobby == "" || Favourite == "") {
            throw "Error: Please enter Hobby and Favourite Number.";
        }
        let success = "Username Generated Successfully";
        document.getElementById("result1").innerHTML = success;
        if (Name != "") {
            let username = Name + "_" + Hobby + Favourite;
            document.getElementById("result2").innerHTML = username;
        }
        else {
            let username = Nick + "_" + Hobby + Favourite;
            document.getElementById("result2").innerHTML = username;
        }
        document.getElementById("result3").innerHTML = "";
    }
    catch (msg) {
        document.getElementById("result3").innerHTML = msg;
        document.getElementById("result1").innerHTML = "";
        document.getElementById("result2").innerHTML = "";
    }
};
