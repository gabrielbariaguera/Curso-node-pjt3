class Processor{
    static Process(data){
        let a = data.split("\r\n"); // \n é a quebra de linha no windows e \r no linux
        let rows = [];

        a.forEach(row => {
            let array = row.split(",");
            rows.push(array);
        });
        
        return rows;
    }
}

module.exports = Processor;