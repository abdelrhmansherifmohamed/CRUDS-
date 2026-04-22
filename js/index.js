// Inputs
var productNameInput = document.getElementById("ProductName");
var productPriceInput = document.getElementById("ProductPrice");
var productCategoryInput = document.getElementById("ProductCategory");
var productDescInput = document.getElementById("ProductDescription");
var imageInput = document.getElementById("ProductImg");
var searchInput = document.getElementById("ProductSearch");
var addbtn = document.getElementById("add");
var updatebtn = document.getElementById("update");

var productList;
var myIndex;
if (localStorage.getItem("products") == null) {
  productList = [];
} else {
  productList = JSON.parse(localStorage.getItem("products"));
  display();
}

function addProduct() {
  if (
    productNameInput.classList.contains("is-valid") &&
    productPriceInput.classList.contains("is-valid") &&
    productCategoryInput.classList.contains("is-valid") &&
    productDescInput.classList.contains("is-valid")
  ) {
    var product = {
      code: productNameInput.value,
      price: productPriceInput.value,
      category: productCategoryInput.value,
      Desc: productDescInput.value,
      img: imageInput.files[0].name,
    };

    productList.push(product);
    // console.log(productList);
    localStorage.setItem("products", JSON.stringify(productList));
    display();
    clear();
  } else {
    alert("No data to show");
  }
}

function clear() {
  productNameInput.value = null;
  productPriceInput.value = null;
  productCategoryInput.value = null;
  productDescInput.value = null;
  imageInput.value == null;


  productNameInput.classList.remove("is-valid")
  productPriceInput.classList.remove("is-valid")
  productCategoryInput.classList.remove("is-valid")
  productDescInput.classList.remove("is-valid")
}

function display() {
  var cartona = "";

  for (var i = 0; i < productList.length; i++) {
    cartona += `
     <div class="col-md-2 ">
      <div class="item">
        <img src="./images/${productList[i].img}" class="w-100" alt="">
        <h2 class="h4">Name:${productList[i].code}</h2>
        <p>Price:${productList[i].price}</p>
        <p>Category:${productList[i].category}</p>
        <p>Desq:${productList[i].Desc}</p>
        <button onclick="deleteProduct(${i})" class="w-100 btn btn-outline-danger">Delete <i class="fas fa-trash"></i></button>
        <button onclick="edit(${i})" class="w-100 btn btn-outline-warning mt-2">Update <i class="fas fa-pen"></i></button>
      </div>
    </div>
    `;
    document.getElementById("myRow").innerHTML = cartona;
  }
}

function deleteProduct(deletedIndex) {
  productList.splice(deletedIndex, 1);
  display();
  localStorage.setItem("products", JSON.stringify(productList));
}

function search() {
  var word = searchInput.value;
  var cartona = "";

  for (var i = 0; i < productList.length; i++) {
    if (productList[i].code.toLowerCase().includes(word.toLowerCase())) {
      cartona += `
     <div class="col-md-2 ">
      <div class="item">
        <img src="./images/${productList[i].img}" class="w-100" alt="">
        <h2 class="h4">Name:${productList[i].code}</h2>
        <p>Price:${productList[i].price}</p>
        <p>Category:${productList[i].category}</p>
        <p>Desq:${productList[i].Desc}</p>
        <button onclick="deleteProduct(${i})" class="w-100 btn btn-outline-danger">Delete <i class="fas fa-trash"></i></button>
        <button class="w-100 btn btn-outline-warning mt-2">Update <i class="fas fa-pen"></i></button>
      </div>
    </div>
    `;
    }
    if (cartona == "") {
      document.getElementById("myRow").innerHTML =
        `<h2 class="bg-black p-3 text-center text-white fs-1 fw-bold ">No Data To Show</h2>`;
    } else {
      document.getElementById("myRow").innerHTML = cartona;
    }
  }
}

function validationInputs(element) {
  var regex = {
    ProductName: /^[A-Z][a-z]{2,10}$/,
    ProductPrice: /^[0-9][0-9]{1,5}$/,
    ProductCategory: /^(tv|mobile|screens|tablet)$/i,
    ProductDescription: /^[a-z]{1,}$/,
  };

  if (regex[element.id].test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");

    element.nextElementSibling.classList.remove("d-none");
  }
}

function edit(index) {
  myIndex = index
  
  productNameInput.value = productList[index].code;
  productPriceInput.value = productList[index].price;
  productCategoryInput.value = productList[index].category;
  productDescInput.value = productList[index].Desc;


  addbtn.classList.add("d-none")
  updatebtn.classList.remove("d-none")


   productNameInput.classList.add("is-valid")
   productPriceInput.classList.add("is-valid")
   productCategoryInput.classList.add("is-valid")
   productDescInput.classList.add("is-valid")
}

function update() {
   if (
    productNameInput.classList.contains("is-valid") &&
    productPriceInput.classList.contains("is-valid") &&
    productCategoryInput.classList.contains("is-valid") &&
    productDescInput.classList.contains("is-valid")
   ) {
     productList[myIndex].code=productNameInput.value
productList[myIndex].price=productPriceInput.value
productList[myIndex].category=productCategoryInput.value
  productList[myIndex].Desc = productDescInput.value
  

  display()
  localStorage.setItem("products", JSON.stringify(productList))
  clear()

  addbtn.classList.remove("d-none")
  updatebtn.classList.add("d-none")
   } else {
     alert("not valid")
  }

}