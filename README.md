# XNotice

Сайты с онлайн-записью для салонов, барбершопов, фотостудий и автомоек.

| Страница | Адрес | Папка |
|---|---|---|
| Демо записи и журнала | https://linuxuserrrr.github.io/xnotice/ | корень |
| Студия маникюра | https://linuxuserrrr.github.io/xnotice/lak-i-tochka/ | `lak-i-tochka` |
| Барбершоп | https://linuxuserrrr.github.io/xnotice/barbershop/ | `barbershop` |
| Фотостудия | https://linuxuserrrr.github.io/xnotice/fotostudiya/ | `fotostudiya` |
| Автомойка | https://linuxuserrrr.github.io/xnotice/avtomoyka/ | `avtomoyka` |

Названия, мастера, адреса и цены в примерах вымышлены. Записи и заявки в демо никуда не отправляются.

## Сайт для нового клиента

1. Скопировать папку с подходящим примером и назвать её латиницей, например `severny-kliper`.
2. В `salon.js` поменять название, ссылку на запись, контакты, часы, услуги и мастеров. На GitHub для этого нужно открыть файл и нажать на карандаш.
3. Положить фотографии в ту же папку и вписать имена файлов в `salon.js`.
4. В `index.html` поменять `<title>` и `description`: они видны в превью ссылки.
5. Сохранить изменения. Страница появится по адресу `https://linuxuserrrr.github.io/xnotice/имя-папки/`.

В папках `barbershop`, `fotostudiya` и `avtomoyka` рисунки лежат в `art.js`, его менять не нужно. Если к услуге указано несколько цен, например `[900, 1100, 1300]`, они идут в том же порядке, что и `classes`.

Главная кнопка ведёт по ссылке `book` из `salon.js`: YCLIENTS, DIKIDI или Telegram.
