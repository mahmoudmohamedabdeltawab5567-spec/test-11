 // 1)
// var number = +window.prompt( 'Enter Your number' );
// console.log( number );

//******************************************************* */
// 2)
// var num = window.prompt( 'enter a number' );

// if( num % 3 == 0 && num % 4 == 0  ){
//     console.log( 'yes' );

// }
// else{
//     console.log( 'No'  );

// }

//******************************************************* */

// 3)
// var num1 = +window.prompt( 'Enter number one : '  );
// var num2 = +window.prompt( 'Enter number two : '  );

// if(  num1 > num2  ){
//     console.log(  num1  );
// }
// else{
//     console.log(  num2  );

// }
//******************************************************* */

// 4)

// var num = window.prompt( 'Enter a number :' )

// if( num > 0  ){
//     console.log( 'postive' );

// }
// else if( num < 0 ){
//     console.log( 'negative' );

// }
// else if( num == 0 ){
//     console.log( 'equal Zero' );

// }

// else{
//     console.log( 'invalid' );

// }

//******************************************************* */

// 5)

// var num1 = +window.prompt( 'Enter a number one :' ) //5   5,6,6
// var num2 = +window.prompt( 'Enter a number one :' ) //4
// var num3 = +window.prompt( 'Enter a number one :' )

// var max,min;

// if( num1 >= num2 && num1 >= num3  ){
//     max = num1;

// }
// else if( num2 >= num1 && num2 >= num3 )
//     max = num2;
// else{
//     max = num3;
// }
// if( num1 <= num2 && num1 <= num3  ){
//     min = num1;

// }
// else if( num2 <= num1 && num2 <= num3 )
//     min = num2;
// else{
//     min = num3;
// }
// console.log( 'max element = ' , max );
// console.log('min element = ' ,  min );

//******************************************************* */

// 6)

// var num = window.prompt( 'enter a number :' )

// if( num % 2 == 0 ){
//     console.log( 'even' );
// }
// else if( num % 2 == 1 ){
//     console.log( 'odd' );

// }
// else{
//     console.log( 'invalid' );

// }

//******************************************************* */

// 8)

// var character = window.prompt( 'Enter the character :' )

// switch (character){
//     case 'a' :
//     case 'e' :
//     case 'o' :
//     case 'u' :
//     case 'i' :
//         console.log( 'vowel' );
//         break;
//     default :
//     console.log( 'constant' );
// }

//******************************************************* */

// 9)

// var num = +window.prompt( 'Enter a number :' )
// var result = "";
// for( var i = 1 ; i <= num ; i++   ){
//     result = i + '';
//     console.log(+result);

// }

//******************************************************* */

// 10)

// var num = + window.prompt( 'Enter a number :' )
// var result = "";

// for( var i = 1 ; i <= 12 ; i++ ){

//     result += (num * i) + " ";

// }
// console.log( result  );

//******************************************************* */

// 11)

// var num = +window.prompt(  'enter a number'  );

// var result = '';

// for( var i = 2 ; i <= num; i+=2  ){

//     result += i  + ' ';

// }
// console.log(result) ;

//******************************************************* */

// 12)

// var num1 = window.prompt(  'enter a number one :'  );
// var num2 = window.prompt(  'enter a number two :'  );

// var result = num1 ** num2

// console.log( result );

//******************************************************* */

// 12)

// var sub1 = +Number( window.prompt(  'Enter marks of subject 1'  ))
// var sub2 = +Number( window.prompt(  'Enter marks of subject 1'  ))
// var sub3 = +Number( window.prompt(  'Enter marks of subject 1'  ))
// var sub4 = +Number( window.prompt(  'Enter marks of subject 1'  ))
// var sub5 = +Number( window.prompt(  'Enter marks of subject 1'  ))

// var total = sub1 + sub2 + sub3 + sub4 + sub5 ;

// var average = total / 5 ;

// var percentage = (total / 500) * 100;

// console.log( 'Totat Marks = ' , total );
// console.log( 'Average Marks = ' , average  );
// console.log( 'Percentage = ' ,  percentage  , '%');

//******************************************************* */

// 13)

// var month = Number(window.prompt( 'enter the month' ))
// var day;

// if( month == 1 ||  month == 3 || month == 5 || month == 7 ||  month == 8 || month == 10 ||  month == 12   ){
//     console.log( 'day in month = 31' );

// }
// else if( month == 4 || month == 6 || month == 9 || month == 11 ){
//     console.log( 'day in month = 30' );

// }
// else if(  month == 2 ){
//     console.log( 'day in month = 28' );

// }
// else{
//     console.log( 'invalid day' );

// }

//******************************************************* */

// 14)

// var Physics = Number( window.prompt( 'Enter marks Physics ' ) );
// var Chemistry = Number( window.prompt( 'Enter marks Chemistry ' ) );
// var Biology = Number( window.prompt( 'Enter marks Biology ' ) );
// var Mathematics = Number( window.prompt( 'Enter marks Mathematics ' ) );
// var Computer = Number( window.prompt( 'Enter marks Physics ' ) );

// var total = Physics + Chemistry + Biology + Mathematics + Computer ;
// var percentage = ( total / 500 ) * 100 ;

// var  grade ;

// if( percentage >= 90 ){

//     grade =  'A';

// }
// else if(percentage >= 80 ){

//     grade =  'B';

// }
// else if( percentage >= 70 ){

//     grade =  'B+';

// }
// else if( percentage >= 60 ){

//     grade =  'c';

// }
// else if( percentage >= 50 ){

//     grade =  'D';

// }
// else{
//     grade = 'F'
// }
// console.log( 'percentage = ' + percentage + '%' );
// console.log( 'grade = ' + grade );

//******************************************************* */

// 15)

// var month = Number(window.prompt('enter the month'))
// var day;

// switch (month) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12: ;
//         console.log(Number('31'));
//         break;
//     case 4: case 6: case 9: case 11: ;
//         console.log(Number('30'));
//         break;

//     case 2:
//         console.log(Number('28'));
//         break;

//     default:
//         console.log('invalid');
// }

/* ****************************************************** */

// 16)
// var charactor = window.prompt('Enter the charactor')
// switch (charactor) {
//     case 'a': case 'e': case 'o': case 'u': case 'i': ;
//         console.log(' vowel ');
//         break;
//     default:
//         console.log('constant');

// }

/* ****************************************************** */
// 17)

// var num1 = Number(window.prompt( 'enter the number one ' ));
// var num2 = Number(window.prompt( 'enter the number two ' ));

// switch (true) {
//     case ( num1 > num2 ):
//         console.log( 'maximum is = ' , num1 );
//         break;
//         case ( num2 > num1 ):
//         console.log( 'maximum is = ' , num2 );
//         break;

//     default:
//         console.log( ' number1 equal number2' );

//         break;
// }

/* ****************************************************** */
// 18)

// var num = Number(window.prompt('enter the number'));
// switch (true) {
//     case (num % 2 == 0):
//         console.log('the number is even');
//         break;

//     default:
//         console.log('the number is odd');
//         break;
// }

/* ****************************************************** */
// 19)

// var num = Number(window.prompt("enter the number"));
// switch (true) {
//     case num > 0:
//         console.log("the number is postive");
//         break;
//     case num < 0:
//         console.log("the number is negative");
//         break;
//     case num == 0:
//         console.log("the number is equal Zero");
//         break;

//     default:
//         console.log("invalid");
//         break;
// }

/* ****************************************************** */
// 20)

// var num1 = Number(window.prompt("enter the number one"));
// var calc = window.prompt("enter the Calculator");
// var num2 = Number(window.prompt("enter the number one"));

// switch (calc) {
//     case "+":
//         console.log(Number(num1 + num2));
//         break;
//     case "-":
//         console.log(Number(num1 - num2));
//         break;
    
//     case "*":
//         console.log(Number(num1 * num2));
//         break;

//     case "/":
//         console.log(Number(num1 / num2));
//         break;

//     case "%":
//         console.log(Number(num1 % num2));
//         break;
        
        
//     default:
//         console.log( 'invalid' );
        
//         break;
// }
