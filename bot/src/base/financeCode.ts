export function DateProcess(dateString: string){
    const dateSplitted = dateString.replace(/[^\d.]/g, '').split('.').map(component => component.trim()),
        isValidDate = /^[0-9]{2}$/.test(dateSplitted[0]) && /^[0-9]{2}$/.test(dateSplitted[1]) && /^[0-9]{4}$/.test(dateSplitted[2]);

    if (isValidDate){
        const dateCheck = new Date(
            parseInt(dateSplitted[2], 10), 
            parseInt(dateSplitted[1], 10) - 1,
            parseInt(dateSplitted[0], 10)
        ), array_to_process = Array.from(dateSplitted.join('')).map(item => parseInt(item));
        
        return !isNaN(dateCheck.getTime()) ? [dateSplitted[0], dateSplitted[1], dateSplitted[2]] : [ 'date_uncorrect' ];
    }
    else return [ 'format_of_date_uncorrect' ];
}

function calculateSecondArcana(day: string, month: string, year: string) {
    
    let arcan2 = [...String(day)].reduce((acc, val) => acc + Number(val), 0) +
             [...String(month)].reduce((acc, val) => acc + Number(val), 0) +
             [...String(year)].reduce((acc, val) => acc + Number(val), 0);

    while (arcan2 > 22) {
        arcan2 = [...String(arcan2)].reduce((acc, val) => acc + Number(val), 0);
    }


    return arcan2;
}

function calculateThirdArcana(day: string, month: string, year: string, arcan2: number) {
    let arcan3 = [...String(day)].reduce((acc, val) => acc + Number(val), 0) +
             [...String(month)].reduce((acc, val) => acc + Number(val), 0) +
             [...String(year)].reduce((acc, val) => acc + Number(val), 0) +
             arcan2;

    while (arcan3 > 22) {
        arcan3 = [...String(arcan3)].reduce((acc, val) => acc + Number(val), 0);
    }


    return arcan3;
}

export default function FinanceCodeCards(input: string){
    const processed = DateProcess(input),
        dayProcessedString = processed[0],
        dayProcessed = Number(parseInt(dayProcessedString[0]) + parseInt(dayProcessedString[1]));

    let arcan1, arcan2, arcan3;

    if (processed[0] !== 'date_uncorrect' && processed[0] !== 'format_of_date_uncorrect'){
        
        arcan1 = parseInt(processed[0]) > 22 ? dayProcessed : parseInt(processed[0]);

        arcan2 = calculateSecondArcana(processed[0], processed[1], processed[2]);

        arcan3 = calculateThirdArcana(processed[0], processed[1], processed[2], arcan2);

        return `${arcan1}_${arcan2}_${arcan3}`;
    }
    else return undefined
}

export function DateNow(): string{
    const date : Date = new Date(),
      monthFormat = (date.getMonth() + 1 < 10 ? '0' : '') + (date.getMonth() + 1),
      dateFormat = (date.getDate() < 10 ? '0' : '') + (date.getDate());
    return `${dateFormat}.${monthFormat}.${date.getFullYear()}`;
}