let singers = JSON.parse(localStorage.getItem("listSinger")) || [
    {id:1, name:"Sơn Tùng M-TP", birthDate:"1994-07-05", nationality:"Việt Nam", followers:8500000, genre:"V-Pop"},
    {id:2, name:"Jisoo", birthDate:"1995-01-03", nationality:"Hàn Quốc", followers:32000000, genre:"K-Pop"},
    {id:3, name:"Taylor Swift", birthDate:"1989-12-13", nationality:"Mỹ", followers:95000000, genre:"Pop"},
];

let checkTbody = document.querySelector(".content");
let checkName = document.getElementById("singer-name");
let checkDob = document.getElementById("singer-dob");
let checkNation = document.getElementById("singer-nationality");
let checkGroup = document.getElementById("singer-follower");
let checkGenre = document.getElementById("singer-genre");
let checkBtn = document.querySelector(".btn-add");

const renderDtata = () => {
    checkTbody.innerHTML="";

    singers.forEach((sing, index) => {
        let newTr = document.createElement("tr");
        newTr.innerHTML = `
                        <td>${index + 1}</td>
                        <td>${sing.name}</td>
                        <td>${sing.birthDate}</td>
                        <td>${sing.nationality}</td>
                        <td>${sing.followers}</td>
                        <td>${sing.genre}</td>
                        <td>
                            <button class="btn-edit" onClick="handleUpdate(${sing.id})">Sửa</button>
                            <button class="btn-delete" onClick="deleteContent(${sing.id})">Xóa</button>
                        </td>
        `;
        checkTbody.appendChild(newTr);
    });
    
    localStorage.setItem("listSinger", JSON.stringify(singers));
}

const addSing = () =>{
     newName = checkName.value.trim();
     newBirth = checkDob.value.trim();
     newNation = checkNation.value.trim();
     newFollow = checkGroup.value.trim();
     newGenre = checkGenre.value.trim();

     if(newName == "" || newBirth == "" || newNation == "" || newGenre == ""){
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
     }

     let newObject = {
        id: singers.length + 1,
        name: newName,
        birthDate: newBirth,
        nationality: newNation,
        followers: newFollow,
        genre: newGenre,
     }

     singers.push(newObject);

     renderDtata();
     
     checkName.value="";
     checkDob.value ="";
     checkNation.value ="";
     checkGroup.value ="";
     checkGenre.value="";
}

let none = document.querySelector(".empty-message");

renderDtata();
checkBtn.addEventListener("click", (e) => {
    if(e.target){
      if (none) none.style.display = "none"; 
      addSing();
    }
});

let reference;
const handleUpdate = (id) => {
   let findIndex = singers.find(s => s.id == id);

   checkName.value = findIndex.name;
   checkDob.value = findIndex.birthDate;
   checkNation.value = findIndex.nationality;
   checkGroup.value = findIndex.followers;
   checkGenre.value = findIndex.genre;
   document.querySelector(".btn-update").style.display = "flex";
   document.querySelector(".btn-delete").style.display = "flex";
   reference = id;
}

document.querySelector(".btn-update").addEventListener("click", () => {
    let index = singers.findIndex(element => element.id == reference); 
    
    singers[index].name = checkName.value;
    singers[index].birthDate = checkDob.value;
    singers[index].nationality = checkNation.value;
    singers[index].followers = checkGroup.value;
    singers[index].genre = checkGenre.value;

    localStorage.setItem("listSinger" , JSON.stringify(singers));
    checkBtn.style.display ="inline-block";
    document.querySelector(".btn-update").style.display = "none";
    document.querySelectorAll(".btn-delete")[0].style.display = "none";

    renderDtata();
    checkName.value="";
    checkDob.value ="";
    checkNation.value ="";
    checkGroup.value ="";
    checkGenre.value ="";
});

const deleteContent = (id) => {
    if (confirm("Bạn có chắc chắn muốn xóa ca sĩ này?")) {
        singers = singers.filter(s => s.id != id);
        renderDtata();
    }
}

let checkSearch = document.querySelector(".search-input");

const findSinger = () => {
    let keyword = checkSearch.value.trim().toLowerCase();
    let filteredSingers = singers.filter(o => 
        o.name.toLowerCase().includes(keyword)
    );
    checkTbody.innerHTML = "";
    if (filteredSingers.length === 0) {
        checkTbody.innerHTML = `<tr><td colspan="7" class="empty-message">Không tìm thấy ca sĩ phù hợp</td></tr>`;
        return;
    } 
    filteredSingers.forEach((sing, index) => {
        let newTr = document.createElement("tr");
        newTr.innerHTML = `
            <td>${index + 1}</td>
            <td>${sing.name}</td>
            <td>${sing.birthDate}</td>
            <td>${sing.nationality}</td>
            <td>${sing.followers}</td>
            <td>${sing.genre}</td>
            <td>
                <button class="btn-edit" onClick="handleUpdate(${sing.id})">Sửa</button>
                <button class="btn-delete" onClick="deleteContent(${sing.id})">Xóa</button>
            </td>
        `;
        checkTbody.appendChild(newTr);
    });
}
let checkSort = document.querySelector(".sort-select");
const sort = () =>{
    let sortType = checkSort.value;
    if (sortType === "down-word") {
        processedSingers.sort((a, b) => a.name.localeCompare(b.name));
    } 
    else if (sortType === "up-word") {
        processedSingers.sort((a, b) => b.name.localeCompare(a.name));
    } 
    else if (sortType === "up-follow") { 
        processedSingers.sort((a, b) => a.followers - b.followers);
    } 
    else if (sortType === "donw-follow") { 
        processedSingers.sort((a, b) => b.followers - a.followers);
    } 
    else if (sortType === "nationA-Z") { 
        processedSingers.sort((a, b) => a.nationality.localeCompare(b.nationality));
    } 
    else {
        processedSingers.sort((a, b) => a.id - b.id); 
    }
}
    sort();
    renderDtata();
    checkSearch.addEventListener("input", findSinger);
    checkSort.addEventListener("change", sort);