    let totalExpenses = 0;
            function addExpense() {
                let name = document.getElementById("expenseName").value;
                let amount = parseFloat(document.getElementById("Amount").value);
                if (name != "" && amount>0) {
                    let li = document.createElement("li");
                    li.innerHTML = name + ": Rs." + amount;
                    document.getElementById("expenseList").appendChild(li);
                    totalExpenses += amount;
                    document.getElementById("total").innerHTML = "Total Expenses: Rs." + totalExpenses;
                    document.getElementById("expenseName").value = "";
                    document.getElementById("Amount").value = "";
                }
            }