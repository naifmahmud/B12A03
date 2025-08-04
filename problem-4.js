/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

if(fileName[0] === '#')
{
    console.log("Store");
}
else if(fileName.includes('.pdf') == true)
{
        console.log("Store");
}
else if(fileName.includes('.docx') == true)
{
        console.log("Store");
}
else{
    console.log("Delete");
}