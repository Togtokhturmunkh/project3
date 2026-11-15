'use strict';

class TableTemplate {
    static fillIn(tableId, dictionary, columnName) {
        const table = document.getElementById(tableId);

        if (!table || !table.rows.length) {
            return;
        }

        /*
         * Загвар боловсруулах туслах функц.
         * Өмнөх төслийн Cs142TemplateProcessor классыг ашиглана.
         */
        const fillCell = (cell) => {
            const processor = new Cs142TemplateProcessor(
                cell.innerHTML
            );

            cell.innerHTML = processor.fillIn(dictionary);
        };

        /*
         * 1. Хүснэгтийн эхний мөрийн бүх нүдийг боловсруулна.
         */
        const headerRow = table.rows[0];

        for (let i = 0; i < headerRow.cells.length; i++) {
            fillCell(headerRow.cells[i]);
        }

        /*
         * 2. Баганы нэрийг олно.
         */
        let columnIndex = -1;

        if (typeof columnName !== 'undefined') {
            for (let i = 0; i < headerRow.cells.length; i++) {
                if (headerRow.cells[i].textContent.trim() === columnName) {
                    columnIndex = i;
                    break;
                }
            }
        }

        /*
         * 3. Бусад мөрүүдийн загварыг боловсруулна.
         */
        for (let i = 1; i < table.rows.length; i++) {
            const row = table.rows[i];

            if (typeof columnName === 'undefined') {
                for (let j = 0; j < row.cells.length; j++) {
                    fillCell(row.cells[j]);
                }
            } else if (
                columnIndex !== -1 &&
                row.cells[columnIndex]
            ) {
                fillCell(row.cells[columnIndex]);
            }
        }

        /*
         * 4. Хүснэгт hidden байсан бол visible болгоно.
         */
        if (window.getComputedStyle(table).visibility === 'hidden') {
            table.style.visibility = 'visible';
        }
    }
}