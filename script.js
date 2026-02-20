  let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]
        let element = document.getElementById("element");
        let totaleven = document.getElementById("totaleven");
        let totalodd = document.getElementById("totalodd");
        let total = document.getElementById("total");
        let even = document.getElementById("even");
        let AvgEven = document.getElementById("avgeven"); 
        let odd = document.getElementById("odd");
        let AvgOdd = document.getElementById("avgodd");
        let higheven = document.getElementById("higheven");
        let highodd = document.getElementById("highodd");

        for(const i of num){
            if(i % 2== 0){
                element.innerHTML += `<span class="even"">
                ${i} is an even number
                </span><br>
                `;
            } else {
                element.innerHTML += `<span class="odd">
                ${i} is an odd number</span><br>
                `;
            }
        }
        //Calculating Sum of all even numbers
        let sumEven = 0;
        for(let e of num){
            if(e % 2 == 0){
                sumEven = sumEven + e;
                totaleven.innerHTML = `
                ${sumEven} is a sum of all even numbers in num array.
                `;
            }
        }
        //Calculating Sum of all odd numbers
        let sumOdd = 0;
        for(let o of num){
            if(o % 2 != 0){
                sumOdd += o;
                totalodd.innerHTML = `
                ${sumOdd} is a sum of all odd numbers in num array.
                `;
            }
        }

        //Calculating sum of all numbers
        let sum = 0;
        for(let n of num){
            sum += n;
            total.innerHTML = `
            ${sum} is the sum of all number in num arrays
            `;
        }

        //Creating new Array of of even numbers
        let evenarray = [];
        for(let ev of num){
            if(ev % 2 == 0){
                evenarray.push(ev);
                even.innerHTML = `
                ${evenarray}
                `;
            }
        }

        //Finding an average of even arrays
        let avgeven = sumEven/evenarray.length;
        AvgEven.innerHTML = `${avgeven} is the average of all even numbers`;
        
        //Creating new Array of of odd numbers
        let oddarray = [];
        for(let od of num){
            if(od % 2 != 0){
                oddarray.push(od);
                odd.innerHTML = `
                ${oddarray}
                `;
            }
        }

        //Finding an average of odd arrays
        let avgodd = sumOdd/oddarray.length;
        AvgOdd.innerHTML = `${avgodd} is the average of all odd numbers`;

        //Finding an highest of even array
        let highestEven = 0;

        for(let highev of evenarray){
            if(highev > highestEven){
                highestEven = highev;
                higheven.innerHTML = `
                ${highestEven} is the highest even number
                `;

            }
        }

        //Finding an highest of odd array
        let highestOdd = Math.max(...oddarray);

        highodd.innerHTML += `<br>${highestOdd} is the highest odd number`;