let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

displayExpenses();

function addExpense(){

    let title = document.getElementById("title").value;

    let amount = document.getElementById("amount").value;

    let category = document.getElementById("category").value;

    if(title === "" || amount === "" || category === ""){

        alert("Please fill all fields");

        return;
    }

    let expense = {

        title,
        amount,
        category
    };

    expenses.push(expense);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();

    clearFields();
}

function displayExpenses(){

    let table = document.getElementById("expenseTable");

    table.innerHTML = "";

    let total = 0;

    expenses.forEach((expense,index)=>{

        total += Number(expense.amount);

        let row = `

            <tr>

                <td>${expense.title}</td>

                <td>₹${expense.amount}</td>

                <td>${expense.category}</td>

                <td>

                    <button class="delete-btn"
                    onclick="deleteExpense(${index})">

                    Delete

                    </button>

                </td>

            </tr>
        `;

        table.innerHTML += row;
    });

    document.getElementById("totalAmount")
    .innerText = total;
}

function deleteExpense(index){

    expenses.splice(index,1);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();
}

function clearFields(){

    document.getElementById("title").value = "";

    document.getElementById("amount").value = "";

    document.getElementById("category").value = "";
}

// Search Functionality
$("#searchInput").on("keyup", function(){

    filterExpenses();
});

// Category Filter
$("#filterCategory").on("change", function(){

    filterExpenses();
});

function filterExpenses(){

    let searchValue =
    $("#searchInput").val().toLowerCase();

    let categoryValue =
    $("#filterCategory").val();

    $("#expenseTable tr").filter(function(){

        let rowText =
        $(this).text().toLowerCase();

        let rowCategory =
        $(this).find("td:eq(2)").text();

        let matchesSearch =
        rowText.indexOf(searchValue) > -1;

        let matchesCategory =
        categoryValue === "all" ||
        rowCategory === categoryValue;

        $(this).toggle(
            matchesSearch && matchesCategory
        );
    });
}