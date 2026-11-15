'use strict';

class DatePicker {
    constructor(id, dateSelectedCallback) {
        this.id = id;
        this.dateSelectedCallback = dateSelectedCallback;
        this.currentDate = new Date();
    }

    render(date) {
        this.currentDate = new Date(
            date.getFullYear(),
            date.getMonth(),
            1
        );

        this.drawCalendar();
    }

    drawCalendar() {
        const container = document.getElementById(this.id);

        if (!container) {
            return;
        }

        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();

        const monthNames = [
            'January', 'February', 'March', 'April',
            'May', 'June', 'July', 'August',
            'September', 'October', 'November', 'December'
        ];

        const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPreviousMonth = new Date(year, month, 0).getDate();

        const weekCount = Math.ceil((firstDay + daysInMonth) / 7);

        const calendar = document.createElement('div');
        calendar.className = 'datepicker';

        const header = document.createElement('div');
        header.className = 'datepicker-header';

        const previousButton = document.createElement('button');
        previousButton.type = 'button';
        previousButton.textContent = '<';

        const title = document.createElement('span');
        title.textContent = monthNames[month] + ' ' + year;

        const nextButton = document.createElement('button');
        nextButton.type = 'button';
        nextButton.textContent = '>';

        previousButton.addEventListener('click', () => {
            this.currentDate = new Date(year, month - 1, 1);
            this.drawCalendar();
        });

        nextButton.addEventListener('click', () => {
            this.currentDate = new Date(year, month + 1, 1);
            this.drawCalendar();
        });

        header.appendChild(previousButton);
        header.appendChild(title);
        header.appendChild(nextButton);
        calendar.appendChild(header);

        const table = document.createElement('table');
        table.className = 'datepicker-calendar';

        const thead = document.createElement('thead');
        const headingRow = document.createElement('tr');

        weekdays.forEach((weekday) => {
            const th = document.createElement('th');
            th.textContent = weekday;
            headingRow.appendChild(th);
        });

        thead.appendChild(headingRow);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');

        for (let week = 0; week < weekCount; week++) {
            const row = document.createElement('tr');

            for (let weekday = 0; weekday < 7; weekday++) {
                const cell = document.createElement('td');

                const dayIndex = week * 7 + weekday - firstDay + 1;
                let day;
                let isCurrentMonth = true;

                if (dayIndex < 1) {
                    day = daysInPreviousMonth + dayIndex;
                    isCurrentMonth = false;
                } else if (dayIndex > daysInMonth) {
                    day = dayIndex - daysInMonth;
                    isCurrentMonth = false;
                } else {
                    day = dayIndex;
                }

                if (isCurrentMonth) {
                    const dayButton = document.createElement('button');
                    dayButton.type = 'button';
                    dayButton.className = 'datepicker-day';
                    dayButton.textContent = String(day);

                    dayButton.addEventListener('click', () => {
                        this.dateSelectedCallback(this.id, {
                            month: month + 1,
                            day: day,
                            year: year
                        });
                    });

                    cell.appendChild(dayButton);
                } else {
                    cell.textContent = String(day);
                    cell.className = 'datepicker-other-month';
                }

                row.appendChild(cell);
            }

            tbody.appendChild(row);
        }

        table.appendChild(tbody);
        calendar.appendChild(table);

        while (container.firstChild) {
            container.removeChild(container.firstChild);
        }

        container.appendChild(calendar);
    }
}