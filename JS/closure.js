function createUser() {
  let balance = 500; // <- outer function variable

  let user = {
    deposit: function(amount) {   // inner function
      balance += amount;          // uses outer variable
      return balance;
    },
    withdraw: function(amount) {
      balance -= amount;          // uses outer variable
      return balance;
    },
    checkBalance: function() {
      return balance;             // uses outer variable
    }
  };

  return user;
}

const customer = createUser();
console.log("Initial Balance:", customer.checkBalance()); // 500
console.log("After Deposit of 200:", customer.deposit(200)); // 700
console.log("After Withdrawal of 100:", customer.withdraw(100)); // 600
// A closure happens when an inner function (or object method) “remembers” and can access variables from its outer function, even after that outer function has finished executing.