let prompt = require('prompt-sync')();

// Loan Eligibility Checker
let age = parseInt(prompt("What is your age: "));
let income = parseInt(prompt("What is your annual income: $"));
let credit = parseInt(prompt("What is your Credit Score: "));
if (age >= 21){
    if(income >= 30000){
        if(credit >= 650){

        }else{
            console.log("Rejected due to credit score being below requirements.");
        }
    }else{
        console.log("Rejected due to income being below requirements.");
    }
console.log("Approved");
}
else{
    console.log("Rejected due to age not reaching requirements.");
}




// Movie Ticket Pricing
let day = prompt("Is it a weekday or the weekend: ");
let price = "";
let age2 = parseInt(prompt("How old are you: "));

if (day === "Weekend" || day === "weekend"){
    let time = prompt("Is it before 5pm or after 5pm: ")
    if(time === "Before" || time === "before"){
        price = 10;
    }else if(time === "after" || time === "After"){
        price = 15;
    }else{
        console.log("Invalid Input");
    }
}
else if(day === "Weekday" || day === "weekend"){
    price = 8
}
else{
    console.log("Invalid Input")
}
if(age2 >= 65){
    let ticket = price * 0.8
}
else{
    ticket = price
}
console.log("The price of your ticket is $" + ticket.toFixed(2));





//Employee Bonus Calculator
let bonus = 1000
let service = parseInt(prompt("How many years have you worked here: "));
if(service >= 5){
    (bonus *= 1.5);
    let rating = parseInt(prompt("What is your performance rating(1-5): "));
    if(rating === 5){
        (bonus += 2000);
    }else if(rating === 4){
        (bonus += 1000);
    }else{
        console.log("No performance bonus");
    }
}
else{
    rating
    if(rating === 5){
        (bonus += 2000);
    }
    else{
        console.log("No performance bonus");
    }
}
let depHead = prompt("Are the department head: ");
if (depHead === "yes" || depHead === "Yes"){
    (bonus *= 1.25);
}
else{
    console.log("No department head bonus");
}
console.log("Your total bonus is $" + bonus.toFixed(2));




// E-commerce Order Processing
let stock = prompt("Is the item in stock: ");
if(stock === "yes" || stock === "Yes"){
    let payment = prompt("Are you using credit or PayPal: ");
    if(payment === "Credit" || payment === "credit"){
        let validity = prompt("Is the card valid: ");
        if(validity === "yes" || validity === "Yes"){
            let address = prompt("Is the address domestic or international: ");
            if (address === "domestic" || address === "Domestic"){
                console.log("Calculating final price...");
            }else if(address === "international" || address === "International"){
                let support = prompt("Is the country supported: ");
                if(address === "yes" || address === "Yes"){
                    console.log("Calculating final price...");
                }else if(address === "no" || address === "No"){
                    console.log("Declined");
                }else{
                    console.log("INVALID INPUT");
                }
            }else{
                console.log("INVALD INPUT");
            }
        }else{
            console.log("Declined");
        }
    }else if(payment === "paypal" || payment === "PayPal"){
     let verification = prompt("Is the card valid: ");
        if(verification === "yes" || verification === "Yes"){
            let address = prompt("Is the address domestic or international: ");
            if (address === "domestic" || address === "Domestic"){
                console.log("Calculating final price...");
            }else if(address === "international" || address === "International"){
                let support = prompt("Is the country supported: ");
                if(address === "yes" || address === "Yes"){
                    console.log("Calculating final price...");
                }else if(address === "no" || address === "No"){
                    console.log("Declined");
                }else{
                    console.log("INVALID INPUT");
                }
            }else{
                console.log("INVALD INPUT");
            }
        }else{
            console.log("Declined");
        }
    }else{
        console.log("INVALID INPUT");
    }
}else if(stock === "no" || stock === "No"){
    console.log("Item is not available for purchase.");
}else{
    console.log("INVALID INPUT");
}




//University Admission System
let gpa = parseInt(prompt("What is your GPA: "));
if(gpa >= 3.0){
    let sat = parseInt(prompt("What is your SAT score: "));
    if(sat >= 1200){
        let activities = prompt("Do you do extracurriculars: ")
        if(activities === "yes" || activities === "Yes"){
            let leadership = prompt("Do you have any leadership roles: ");
            if(leadership === "Yes" || leadership === "yes"){
                console.log("Admitted with Honors");
            }else if(leadership === "no" || leadership === "No"){
                console.log("Admitted");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(activities === "no" || activities === "No"){
            if(sat >= 1400){
                console.log("Admitted on probation");
            }else{
                console.log("Rejected due to no activites and SAT lower than 1400.")
            }
        }else{
            console.log("INVALID INPUT");
        }
    }else{
        console.log("Rejected due to low SAT.");
    }
}
else{
    console.log("Rejected due to low GPA");
}




// Insurance Premium Calculator
let premium = 1000
let age3 = parseInt(prompt("How old are you: "));
let accidents = prompt("Have you been in an accident: ");
if(age3 < 25){
    (premium += 500);
    if(accidents === "yes" || accidents === "Yes"){
        (premium += 300);
    }else{
        (premium);
    }
}else if(age3 >= 25){
    let experience = parseInt(prompt("How many years of experience do you have: "));
    if(experience < 5){
        (premium += 200);
    }else if(experience >= 5){
        if(accidents === "no" || accidents === "No"){
            (premium -= 150);
        }else{
            (premium);
        }
    }else{
        console.log("INVALID INPUT");
    }
}else{
    console.log("INVALID INPUT");
}
if(premium > 1500){
    let cars = prompt("Are there multiple cars: ");
    if(cars === "yes" || cars === "Yes"){
        (premium *= 0.9);
    }else{
        console.log("No Discount");
    }
}else{
    console.log("Your total insurance is $" + premium);
}




//Restaurant Bill Calculator
let bill = parseInt(prompt("What is the inital bill total: $"))
let tip = "";
let party = parseInt(prompt("How many people are in the party: "));
if(bill > 50){
    if(party >= 6){
        tip = 1.18
    }else if(party < 6){
        if(party <= 6){
            if(bill <= 50){
                console.log("We would suggest a 15% tip");
            }else{
                console.log(" ")
            }
            let choose = parseInt(prompt("What is the tip of choice(1.15, 1.18, 1.20): "));
            if(choose = 1.15){
                (bill *= 1.15);
            }else if(choose = 1.18){
                (bill *= 1.18);
            }else if(choose = 1.20){
                (bill *= 1.20);
            }else{
                console.log("INVALID INPUT");
            }
        }
    }
}else{
     if(party <= 6){
        if(bill <= 50){
            console.log("We would suggest a 15% tip");
        }else{
            console.log(" ")
        }
        let choose = parseInt(prompt("What is the tip of choice(1.15, 1.18, 1.20): "));
        if(choose = 1.15){
            (bill *= 1.15);
        }else if(choose = 1.18){
            (bill *= 1.18);
        }else if(choose = 1.20){
            (bill *= 1.20);
        }else{
            console.log("INVALID INPUT");
        }
    }
}
let card = prompt("Do you have a rewards card: ");
if(card === "yes" || card === "Yes"){
    (bill *= 0.9);
}
else{
    (bill)
}
let result = bill;
console.log("Your total is $" + bill.toFixed(2));




//Job Application Filter
let degree = prompt("Does the candidate have the required degree: ");
let experience2 = parseInt(prompt("How many years of experience does the candidate have: "));
let certifications = prompt("Does the candidate have the certifications: ")
if(degree === "yes" || degree === "Yes"){
    if(experience2 >= 2){
        if(certifications === "yes" || certifications === "Yes"){
            console.log("Strong Candidate");
            let relocate = prompt("Are you willing to relocate: ");
            if(relocate === "yes" || relocate === "Yes"){
                console.log("Priority Review");
            }else{
                console.log("Not Priority");
            }
        }else if(certifications === "no" || certifications === "No"){
            let relocate = prompt("Are you willing to relocate: ");
            if(experience2 >= 5){
                console.log("Qualified candidate");
            }else{
                console.log("Not enough experience for no certifications.")
            }
            if(relocate === "yes" || relocate === "Yes"){
                console.log("Priority review");
            }else{
                console.log(" ");
            }
        }else{
            console.log("INVALID INPUT");
        }
    }else if(experience2 < 2){
        console.log("Entry-level consideration")
    }
}else{
    console.log("Rejected due to no degree");
}




// Gym Membership Pricing
let membership = 50
let type = prompt("What membership do they want(Basic, Premium, VIP): ");
let age4 = parseInt(prompt("How old are they: "));
let contract = prompt("Are they signing up for the annual contract: ");
if(type === "Basic" || type === "basic"){
    (membership);
}else if(type === "Premium" || type === "premium"){
    (membership += 30);
    if(contract === "yes" || contract === "Yes"){
        console.log("Free Gym Bag and group classes");
        (membership *= .833);
    }else{
        console.log("$" + membership + " and group classes.");
    }
}else if(type === "VIP"){
    (membership += 70);
    if(contract === "yes" || contract === "Yes"){
        console.log("Free Gym Bag and personal trainer");
        (membership *= .833);
    }else{
        console.log("$" + membership + " and personal trainer.");
    }
}else{
    console.log("INVALID INPUT");
}
if(age4 < 25){
    (membership *= 0.8);
}else{
    console.log("No student discount")
}
console.log("Your membership is $" + membership.toFixed(2) + " per month.");





// Hotel Room Pricing System
let base = 100;
let room = prompt("What room are they wanting(Standard, Deluxe, Suite): ");
let season = prompt("What is season is it(Peak, Regular, Off-peak): ");
let length = parseInt(prompt("How long are they staying: "));
let status = prompt("What is their royaly status(None, Silver, Gold, Platinum): ");


if(room === "Standard" || room === "standard"){
    (room);
    if(season === "Peak"){
        (base *= 1.5);
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else{
            console.log("INVALID INPUT");
    }
    }else if(season === "Off-peak"){
        (base *= 0.8);
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else{
            console.log("INVALID INPUT");
        }
    }else if(season === "Regular" || season === "regular"){
        console.log("Nothing species for regular season.")
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else{
            console.log("INVALID INPUT");
        }
    }else{
        console.log("INVALID INPUT");
    }
}else if(room === "Deluxe"){
    (base += 50);
    if(season === "Peak"){
        (base *= 1.5);
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length < 7){
            console.log("No discount");
        }else{
            console.log("INVALID INPUT");
        }
    }else if(season === "Off-peak"){
        (base *= 0.8);
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length < 7){
            console.log("No discount");
        }else{
            console.log("INVALID INPUT");
        }
    }else if(season === "Regular" || season === "regular"){
        console.log("Nothing species for regular season.")
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else{
            console.log("INVALID INPUT");
        }
    }
}else if(room === "Suite"){
    (base += 150);
    if(season === "Peak"){
        (base *= 1.5);
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length < 7){
            console.log("No discount");
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else{
            console.log("INVALID INPUT");
        }
    }else if(season === "Off-peak"){
        (base *= 0.8);
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length < 7){
            console.log("No discount");
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else{
            console.log("INVALID INPUT");
        }
    }else if(season === "Regular" || season === "regular"){
        console.log("Nothing species for regular season.")
        if(length >= 7 && length < 14){
            (base *= 0.85);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else if(length >= 14){
            (base *= 0.75);
            if(status === "Silver"){
                console.log("Free Breakfast")
            }else if(status === "Gold"){
                console.log("Free Breakfast + room upgrade to next tier.");
            }else if(status === "Platinum"){
                console.log("Free breakfast + free parking + 10% additional discount")
            }else if(status === "None" || status === "none"){
                console.log("Nothing extra");
            }else{
                console.log("INVALID INPUT");
            }
        }else{
            console.log("INVALID INPUT");
        }
}else{
    console.log("INVALID INPUT");
}
}
console.log("The price of you staying is $" + base.toFixed(2));

