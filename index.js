"use strict"

const UserInitial = document.querySelector("#initial-user");
const IdUser = document.querySelector("#id-user");
const loginButton = document.querySelector(".login-btn");
const welcomeMessage = document.querySelector(".welcome-message");
const mainSection = document.querySelector(".main__section");
const balanceDate = document.querySelector(".date");
const Balance = document.querySelector("#balance");

const movementRow = document.querySelector(".movement_row");
const movementType = document.querySelectorAll(".movement__type");
const movementDate = document.querySelectorAll(".movement__date");
const movementValue = document.querySelectorAll(".movement__value");
const containerMovement = document.querySelector(".all__movements");

const userToTransferInitial = document.querySelector(".user__transfer_initial");
const amountToTransfer = document.querySelector(".amount__to__transfer");
const transferButton = document.querySelector(".transfer__btn");

const loanRequestAmount = document.querySelector(".loan___amount_request");
const loanRequestButton  = document.querySelector(".loan__btn");

const closeAccountUserInitial = document.querySelector(".close__account__user__initial");
const closeAccountUserId = document.querySelector(".close__account__user__id");
const closeAccountButton = document.querySelector(".close_account_btn");

const summaryValueIn = document.querySelector(".summary__value__in");
const summaryValueOut = document.querySelector(".summary__value__out");
const summaryValueInterest = document.querySelector(".summary__value__interest");
const allSummaryValues = document.querySelectorAll(".summary__value");

const btnSort = document.querySelector(".btn__sort");
const logoutTimer = document.querySelector(".logout-time");


const account1 = {
  owner: 'Wilson David',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2020-05-27T17:01:17.194Z',
    '2025-09-06T18:49:59.371Z',
    '2025-09-09T12:01:20.894Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT', // de-DE
};


const account2 = {
  owner: 'Sarah Joseph',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',   
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2025-09-02T18:49:59.371Z',
    '2025-09-09T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2];

const formatCurrency = (value, locale, currency) =>{
    return new Intl.NumberFormat(locale, {
        style:"currency",
        currency:currency,
    }).format(value);
}

const displayFormatDate = (date, locale) =>{
    const getDaysPassed = (date1, date2) =>{
        return Math.round(Math.abs(date1 - date2) / (1000 * 60 * 60 * 24));
    }

    const daysPass = getDaysPassed(new Date(), date);
    if(daysPass === 0){
        return "Today";
    }
    if(daysPass === 1) return "Yesterday";

    if(daysPass <= 7){
        return `${daysPass} days ago`;
    }
    else{
        return new Intl.DateTimeFormat(locale).format(date)
    }
}



const displayMovements = function(acc, sort=false){
    containerMovement.innerHTML = "";

    const movementAndDate = acc.movements.map((mov, i) =>{
        return {movements:mov, moveDate:acc.movementsDates.at(i)}
    });


    if(sort){
        movementAndDate.sort((a, b) => a.movements - b.movements);
    }
    
    movementAndDate.forEach((obj, i) =>{
        const {movements, moveDate} = obj;
        const type = movements > 0 ? "deposit" : "withdrawal";

        const now = new Date(moveDate)
        const dateToDisplay = displayFormatDate(now, acc.locale);
        // const newDate = new Date(moveDate);
        // const year = newDate.getFullYear();
        // const date = newDate.getDate();
        // const month = newDate.getMonth() + 1;

        // const fullDate = `${date}/${month}/${year}`
        const formatCurr = formatCurrency(movements, acc.locale, acc.currency);

        const html = `<div class="movement_row">
            <div class=" movement__type movement_type__${type}">
                ${i + 1} ${type}
            </div>
            <div class="movement__date">
                ${dateToDisplay}
            </div>
            <div class="movement__value">${formatCurr}</div>
        </div>`;
        containerMovement.insertAdjacentHTML('afterbegin', html);
        
    });

};

const calculateBalanceTotal = (acc)=>{
    acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
    const formatCurr = formatCurrency(acc.balance, acc.locale, acc.currency);
    Balance.textContent = `${formatCurr}`;
};

const createUserName = (accounts) =>{
    accounts.forEach((acc) => {
        acc.username = acc.owner.
        toLowerCase().split(" ").map((name) => name[0]).join("");
    });
};

createUserName(accounts);



const displaySummary = (acc) =>{
    const In = acc.movements.filter(mov =>{
        return mov > 0;
    }).reduce((acc, mov) => acc + mov, 0);

    summaryValueIn.textContent = `${Math.abs(In).toFixed(2)} ${acc.currency}`;

    const Out = acc.movements.filter(mov =>{
        return mov < 0;
    }).reduce((acc, mov) => acc + mov, 0);

    summaryValueOut.textContent = `${Math.abs(Out).toFixed(2)} ${acc.currency}`;

    const Interest = acc.movements.filter(mov =>{
        return mov > 0;
    }).map(deposit => (deposit * acc.interestRate) / 100).filter((int, i, arr) =>{
        return int >= 1;
    }).reduce((acc, int) => acc + int, 0);
    summaryValueInterest.textContent = `${Math.abs(Interest).toFixed(2)} ${acc.currency}`;

}

const UpdateUi = (acc) =>{
    displayMovements(acc);
    calculateBalanceTotal(acc);
    displaySummary(acc);
    const dates = new Date();
    const options = {
        hour:"numeric",
        minute:"numeric",
        day:"numeric",
        month:"numeric",
        weekday: "long",
    }

    const locale = acc.locale;
    balanceDate.textContent = new Intl.DateTimeFormat(locale, options).format(dates);
};

let currentAccount, timer;

const formatTimeInterval = ()=>{
    let setTime = 5630;

    const tickClock = () =>{
        let minutes = String(Math.floor(setTime / 60)).padStart(2, 0);
        let second = String(Math.floor(setTime % 60)).padStart(2, 0);

        logoutTimer.textContent = `${minutes}:${second}`

        if(setTime === 0){
            clearInterval(timer);
            welcomeMessage.textContent = "Log in to get Started";
            document.querySelector(".main__container").style.opacity = 0;
            document.querySelector(".display-message").style.opacity = 100;
        }

        setTime -= 1;
    }

    tickClock();
    const timer = setInterval(tickClock, 1000);
    return timer;
}


loginButton.addEventListener("click", (e)=>{
    e.preventDefault();
    currentAccount = accounts.find(
        acc => acc.username === UserInitial.value
    );

    if( currentAccount?.pin === Number(IdUser.value)){
        welcomeMessage.textContent = `Hi
        ${currentAccount.owner.split(" ")[0]}, Welcome back!`;
    };

    UserInitial.value = "";
    IdUser.value = "";

    if(timer){
        clearInterval(timer);
    }

    timer = formatTimeInterval();

    UpdateUi(currentAccount);
    document.querySelector(".main__container").style.opacity = 100;
    document.querySelector(".display-message").style.opacity = 0
});


let sorted = false;
btnSort.addEventListener("click", (e) =>{
    e.preventDefault();
    
    displayMovements(currentAccount, !sorted);
    sorted != sorted;

    clearInterval(timer)
    timer = formatTimeInterval();
});


transferButton .addEventListener("click", (e)=>{
    e.preventDefault();
    const amount = Number(amountToTransfer.value);
    const receiverAccount = accounts.find(
        (acc) => acc.username === userToTransferInitial.value);

    amountToTransfer.value = userToTransferInitial.value = "";
    
    if(amount > 0 &&
    receiverAccount &&
    currentAccount.balance >= amount
    && receiverAccount?.username !== currentAccount.username){
        currentAccount.movements.push(-amount);
        receiverAccount.movements.push(amount);
        currentAccount.movementsDates.push(new Date().toISOString());
        receiverAccount.movementsDates.push(new Date().toISOString());
    }
    UpdateUi(currentAccount);
    clearInterval(timer)
    timer = formatTimeInterval();
});

loanRequestButton.addEventListener("click", (e) =>{
    e.preventDefault();
    const amountLoan = Math.floor(loanRequestAmount.value);
    if(amountLoan > 0 && currentAccount.movements.some(mov => mov >= amountLoan * 0.1)){
      alert("Waiting............")
        setTimeout(() =>{
            currentAccount.movements.push(amountLoan);
            currentAccount.movementsDates.push(new Date().toISOString());
            UpdateUi(currentAccount);
            clearInterval(timer)
            timer = formatTimeInterval();
        }, 5000);
    }
    loanRequestAmount.value = "";

    
});

closeAccountButton.addEventListener("click", (e) =>{
    e.preventDefault();
    const userId = Number(closeAccountUserId.value);
    const initalUser = closeAccountUserInitial.value;

    if(currentAccount.pin === userId
        && currentAccount.username === initalUser
    ){
        let index = accounts.findIndex(acc => 
        acc.username === currentAccount.username);
        accounts.splice(index, 1);
        document.querySelector(".main__container").style.opacity = 0;
        document.querySelector(".display-message").style.opacity = 100;
    }
    closeAccountUserId.value = closeAccountUserInitial.value = "";
});






