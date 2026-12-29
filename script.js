const T = {
ka:{levels:["ადვილი","საშუალო","რთული"],master:"🏆 თქვენ მოიპოვეთ მასტერის ტიტული!",title:"სიტყვა ცხოვრებისა",sub:"ბიბლიური მუხლები და ამბები",bible:"ბიბლია",quiz:"კითხვები",daily:"დღის მუხლი",other:"სხვა მუხლი",stories:"ცნობილი ამბები",yes:"სწორია!",no:"არასწორია. სწორი პასუხია: ",next:"შემდეგი",result:"შედეგი",score:"თქვენი შედეგი: ",again:"თავიდან",
verses:[["ღმერთი სიყვარულია.","1 იოანე 4:8"],["უფალია ჩემი მწყემსი, არაფერი მომაკლდება.","ფსალმუნი 22:1"],["თავდაპირველად ღმერთმა შექმნა ცა და მიწა.","დაბადება 1:1"],["ითხოვეთ და მოგეცემათ, ეძებეთ და ჰპოვებთ.","მათე 7:7"]],
list:["სამყაროს შექმნა (დაბადება 1–2)","ნოეს კიდობანი (დაბადება 6–9)","დავითი და გოლიათი (1 მეფეთა 17)","ქრისტეს შობა (ლუკა 2)"]},
ru:{levels:["Лёгкий","Средний","Сложный"],master:"🏆 Вы получили титул Мастера!",title:"Слово жизни",sub:"Библейские стихи и истории",bible:"Библия",quiz:"Вопросы",daily:"Стих дня",other:"Другой стих",stories:"Известные истории",yes:"Верно!",no:"Неверно. Правильный ответ: ",next:"Дальше",result:"Результат",score:"Ваш результат: ",again:"Сначала",
verses:[["Бог есть любовь.","1 Иоанна 4:8"],["Господь — Пастырь мой; я ни в чем не буду нуждаться.","Псалом 22:1"],["В начале сотворил Бог небо и землю.","Бытие 1:1"],["Просите, и дано будет вам; ищите, и найдете.","Матфея 7:7"]],
list:["Сотворение мира (Бытие 1–2)","Ноев ковчег (Бытие 6–9)","Давид и Голиаф (1 Царств 17)","Рождество Христово (Луки 2)"]},
en:{levels:["Easy","Medium","Hard"],master:"🏆 You earned the title of Master!",title:"Word of Life",sub:"Bible verses and stories",bible:"Bible",quiz:"Questions",daily:"Verse of the day",other:"Another verse",stories:"Well-known stories",yes:"Correct!",no:"Not quite. The answer is: ",next:"Next",result:"Result",score:"Your score: ",again:"Start again",
verses:[["God is love.","1 John 4:8"],["The Lord is my shepherd; I shall not want.","Psalm 23:1"],["In the beginning God created the heaven and the earth.","Genesis 1:1"],["Ask, and it shall be given you; seek, and ye shall find.","Matthew 7:7"]],
list:["The creation (Genesis 1–2)","Noah's ark (Genesis 6–9)","David and Goliath (1 Samuel 17)","The birth of Christ (Luke 2)"]}
};

// [correct answer number (from 0), ka, ru, en]; each language: question|answer|answer|answer
const Q = [
[1,"ვინ ააშენა კიდობანი?|მოსე|ნოე|აბრაამი","Кто построил ковчег?|Моисей|Ной|Авраам","Who built the ark?|Moses|Noah|Abraham"],
[2,"ვინ დაამარცხა გოლიათი?|საული|სამსონი|დავითი","Кто победил Голиафа?|Саул|Самсон|Давид","Who defeated Goliath?|Saul|Samson|David"],
[0,"სად დაიბადა იესო?|ბეთლემში|ნაზარეთში|იერუსალიმში","Где родился Иисус?|В Вифлееме|В Назарете|В Иерусалиме","Where was Jesus born?|Bethlehem|Nazareth|Jerusalem"],
[1,"ვინ მიიღო ათი მცნება?|ილია|მოსე|იოსები","Кто получил десять заповедей?|Илия|Моисей|Иосиф","Who received the Ten Commandments?|Elijah|Moses|Joseph"],
[2,"რამდენი მოციქული აირჩია იესომ?|7|10|12","Сколько апостолов избрал Иисус?|7|10|12","How many apostles did Jesus choose?|7|10|12"],
[0,"რა ერქვა ბაღს, სადაც ადამი და ევა ცხოვრობდნენ?|ედემი|გეთსიმანია|კარმელი","Как назывался сад, где жили Адам и Ева?|Эдем|Гефсимания|Кармил","What was Adam and Eve's garden called?|Eden|Gethsemane|Carmel"],
[1,"ვინ მოკლა აბელი?|სეთი|კაენი|ლამექი","Кто убил Авеля?|Сиф|Каин|Ламех","Who killed Abel?|Seth|Cain|Lamech"],
[0,"ვინ ჩააგდეს ლომების ხაროში?|დანიელი|იერემია|ელისე","Кого бросили в ров со львами?|Даниила|Иеремию|Елисея","Who was thrown into the lions' den?|Daniel|Jeremiah|Elisha"],
[2,"ვინ გადაყლაპა დიდმა თევზმა?|იობი|ამოსი|იონა","Кого проглотила большая рыба?|Иова|Амоса|Иону","Who was swallowed by a great fish?|Job|Amos|Jonah"],
[1,"რაში იყო სამსონის ძალა?|მახვილში|თმაში|ბეჭედში","В чём была сила Самсона?|В мече|В волосах|В перстне","Where was Samson's strength?|His sword|His hair|His ring"],
[0,"რით იყო განთქმული მეფე სოლომონი?|სიბრძნით|სიმაღლით|ნადირობით","Чем прославился царь Соломон?|Мудростью|Ростом|Охотой","What was King Solomon famous for?|Wisdom|Height|Hunting"],
[2,"ვინ მონათლა იესო?|პეტრემ|პავლემ|იოანე ნათლისმცემელმა","Кто крестил Иисуса?|Пётр|Павел|Иоанн Креститель","Who baptized Jesus?|Peter|Paul|John the Baptist"],
[1,"რა იყო იესოს პირველი სასწაული გალილეის კანაში?|პურის გამრავლება|წყლის ღვინოდ ქცევა|ბრმის განკურნება","Какое первое чудо Иисус совершил в Кане Галилейской?|Умножил хлеб|Превратил воду в вино|Исцелил слепого","What was Jesus' first miracle at Cana?|Multiplying bread|Turning water into wine|Healing a blind man"],
[0,"ვინ უარყო იესო სამჯერ?|პეტრემ|თომამ|ანდრიამ","Кто трижды отрёкся от Иисуса?|Пётр|Фома|Андрей","Who denied Jesus three times?|Peter|Thomas|Andrew"],
[2,"რამდენ დღეს წვიმდა წარღვნის დროს?|7|12|40","Сколько дней шёл дождь во время потопа?|7|12|40","How many days did the flood rain fall?|7|12|40"],
[0,"ვინ გამოიყვანა ისრაელი ეგვიპტიდან?|მოსემ|აარონმა|იესო ნავეს ძემ","Кто вывел Израиль из Египта?|Моисей|Аарон|Иисус Навин","Who led Israel out of Egypt?|Moses|Aaron|Joshua"],
[1,"ვინ იყო აბრაამის ცოლი?|რებეკა|სარა|რახილი","Кто был женой Авраама?|Ревекка|Сарра|Рахиль","Who was Abraham's wife?|Rebekah|Sarah|Rachel"],
[2,"ვინ შეეძინათ აბრაამსა და სარას?|იაკობი|ესავი|ისაკი","Кто родился у Авраама и Сарры?|Иаков|Исав|Исаак","Who was born to Abraham and Sarah?|Jacob|Esau|Isaac"],
[0,"რა სახელი ეწოდა იაკობს?|ისრაელი|იუდა|ეფრემი","Какое имя получил Иаков?|Израиль|Иуда|Ефрем","What new name was Jacob given?|Israel|Judah|Ephraim"],
[1,"რამდენი ვაჟი ჰყავდა იაკობს?|10|12|7","Сколько сыновей было у Иакова?|10|12|7","How many sons did Jacob have?|10|12|7"],
[2,"ვინ გაყიდეს ძმებმა?|ბენიამინი|რუბენი|იოსები","Кого продали братья?|Вениамина|Рувима|Иосифа","Who was sold by his brothers?|Benjamin|Reuben|Joseph"],
[0,"ვინ იყო იესოს დედა?|მარიამი|ელისაბედი|მართა","Кто был матерью Иисуса?|Мария|Елисавета|Марфа","Who was the mother of Jesus?|Mary|Elizabeth|Martha"],
[1,"ვინ იყო პირველი ადამიანი?|ენოქი|ადამი|ნოე","Кто был первым человеком?|Енох|Адам|Ной","Who was the first man?|Enoch|Adam|Noah"],
[2,"რომელ დღეს დაისვენა ღმერთმა?|პირველ|მეექვსე|მეშვიდე","В какой день Бог почил от дел?|В первый|В шестой|В седьмой","On which day did God rest?|First|Sixth|Seventh"],
[0,"ვინ იყო ისრაელის პირველი მეფე?|საული|დავითი|სოლომონი","Кто был первым царём Израиля?|Саул|Давид|Соломон","Who was Israel's first king?|Saul|David|Solomon"],
[1,"რომელი ზღვა გადალახა ისრაელმა?|შავი|წითელი|მკვდარი","Какое море перешёл Израиль?|Чёрное|Красное|Мёртвое","Which sea did Israel cross?|Black Sea|Red Sea|Dead Sea"],
[2,"რომელ მთაზე მიიღო მოსემ მცნებები?|არარატზე|თაბორზე|სინას მთაზე","На какой горе Моисей получил заповеди?|Арарат|Фавор|Синай","On which mountain did Moses receive the commandments?|Ararat|Tabor|Sinai"],
[0,"რომელმა ფრინველმა მოუტანა ნოეს ზეთისხილის ფოთოლი?|მტრედმა|ყორანმა|არწივმა","Какая птица принесла Ною масличный лист?|Голубь|Ворон|Орёл","Which bird brought Noah an olive leaf?|Dove|Raven|Eagle"],
[1,"ვინ აუხსნა ფარაონს სიზმრები?|დანიელმა|იოსებმა|მოსემ","Кто истолковал сны фараона?|Даниил|Иосиф|Моисей","Who explained Pharaoh's dreams?|Daniel|Joseph|Moses"],
[2,"რომელმა დედოფალმა გადაარჩინა თავისი ხალხი?|იზებელმა|ვასთიმ|ესთერმა","Какая царица спасла свой народ?|Иезавель|Астинь|Есфирь","Which queen saved her people?|Jezebel|Vashti|Esther"],
[0,"ვინ იყო რუთის დედამთილი?|ნოემი|ანა|დებორა","Кто была свекровью Руфи?|Ноеминь|Анна|Девора","Who was Ruth's mother-in-law?|Naomi|Hannah|Deborah"],
[1,"რომელი წინასწარმეტყველი ავიდა ზეცად ქარბორბალით?|ელისე|ილია|ესაია","Какой пророк вознёсся на небо в вихре?|Елисей|Илия|Исаия","Which prophet went up to heaven in a whirlwind?|Elisha|Elijah|Isaiah"],
[2,"ვინ ავიდა ხეზე იესოს სანახავად?|ნიკოდემოსი|ბართიმე|ზაქე","Кто влез на дерево, чтобы увидеть Иисуса?|Никодим|Вартимей|Закхей","Who climbed a tree to see Jesus?|Nicodemus|Bartimaeus|Zacchaeus"],
[0,"რომელი მოციქული გაემართა წყალზე იესოსკენ?|პეტრე|იოანე|იაკობი","Какой апостол пошёл по воде к Иисусу?|Пётр|Иоанн|Иаков","Which apostle walked on water to Jesus?|Peter|John|James"],
[1,"ვინ აღადგინა იესომ ოთხი დღის შემდეგ?|იაიროსი|ლაზარე|სტეფანე","Кого Иисус воскресил на четвёртый день?|Иаира|Лазаря|Стефана","Whom did Jesus raise after four days?|Jairus|Lazarus|Stephen"],
[2,"რამდენი პურით დაანაყრა იესომ ხუთი ათასი კაცი?|2|7|5","Сколькими хлебами Иисус накормил пять тысяч?|2|7|5","With how many loaves did Jesus feed the five thousand?|2|7|5"],
[0,"ვინ გასცა იესო?|იუდა ისკარიოტელმა|პილატემ|კაიაფამ","Кто предал Иисуса?|Иуда Искариот|Пилат|Каиафа","Who betrayed Jesus?|Judas Iscariot|Pilate|Caiaphas"],
[1,"რამდენ ვერცხლად გასცეს იესო?|20|30|40","За сколько сребреников предали Иисуса?|20|30|40","For how many pieces of silver was Jesus betrayed?|20|30|40"],
[2,"რა სახელით გახდა ცნობილი სავლე?|ბარნაბა|ტიმოთე|პავლე","Под каким именем стал известен Савл?|Варнава|Тимофей|Павел","By what name did Saul of Tarsus become known?|Barnabas|Timothy|Paul"],
[0,"რომელია ბიბლიის ბოლო წიგნი?|გამოცხადება|იუდას ეპისტოლე|საქმეები","Какая последняя книга Библии?|Откровение|Послание Иуды|Деяния","What is the last book of the Bible?|Revelation|Jude|Acts"],
[1,"რომელ ქალაქში გაიზარდა იესო?|ბეთლემში|ნაზარეთში|იერიქონში","В каком городе вырос Иисус?|Вифлеем|Назарет|Иерихон","In which town did Jesus grow up?|Bethlehem|Nazareth|Jericho"],
[2,"რომელ მდინარეში მოინათლა იესო?|ნილოსში|ევფრატში|იორდანეში","В какой реке крестился Иисус?|Нил|Евфрат|Иордан","In which river was Jesus baptized?|Nile|Euphrates|Jordan"],
[0,"რამდენ დღეს იმარხულა იესომ უდაბნოში?|40|30|7","Сколько дней Иисус постился в пустыне?|40|30|7","How many days did Jesus fast in the wilderness?|40|30|7"],
[1,"რომელი ქალაქის კედლები დაინგრა საყვირების ხმაზე?|ბაბილონის|იერიქონის|ნინევიის","Стены какого города пали от звука труб?|Вавилона|Иерихона|Ниневии","Which city's walls fell at the sound of trumpets?|Babylon|Jericho|Nineveh"],
[2,"ვინ ჩაანაცვლა მოსე წინამძღოლად?|აარონმა|გედეონმა|იესო ნავეს ძემ","Кто сменил Моисея во главе народа?|Аарон|Гедеон|Иисус Навин","Who led the people after Moses?|Aaron|Gideon|Joshua"],
[0,"ვინ იყო მოსეს ძმა?|აარონი|ხური|იეთრო","Кто был братом Моисея?|Аарон|Ор|Иофор","Who was Moses' brother?|Aaron|Hur|Jethro"],
[1,"რა დაინახა მოსემ ცეცხლმოკიდებული?|კარავი|მაყვლის ბუჩქი|საკურთხეველი","Что горящее увидел Моисей?|Шатёр|Терновый куст|Жертвенник","What did Moses see burning?|A tent|A bush|An altar"],
[2,"რით გამოკვება ღმერთმა ხალხი უდაბნოში?|ქერით|ლეღვით|მანანით","Чем Бог кормил народ в пустыне?|Ячменём|Смоквами|Манной","What did God feed the people in the wilderness?|Barley|Figs|Manna"],
[0,"რამდენი სასჯელი დაატყდა ეგვიპტეს?|10|7|12","Сколько казней постигло Египет?|10|7|12","How many plagues struck Egypt?|10|7|12"],
[1,"რისი აშენება სცადეს ბაბილონში?|ტაძრის|გოდოლის|ხიდის","Что пытались построить в Вавилоне?|Храм|Башню|Мост","What did people try to build at Babel?|A temple|A tower|A bridge"],
[2,"ვინ ააშენა პირველი ტაძარი იერუსალიმში?|დავითმა|საულმა|სოლომონმა","Кто построил первый храм в Иерусалиме?|Давид|Саул|Соломон","Who built the first temple in Jerusalem?|David|Saul|Solomon"],
[0,"ვის მიაწერენ ფსალმუნების დიდ ნაწილს?|დავითს|მოსეს|ესაიას","Кому приписывают многие псалмы?|Давиду|Моисею|Исаии","Who is credited with many of the Psalms?|David|Moses|Isaiah"],
[1,"ვინ იყო სამუელის დედა?|სარა|ანა|რუთი","Кто была матерью Самуила?|Сарра|Анна|Руфь","Who was Samuel's mother?|Sarah|Hannah|Ruth"],
[2,"ვინ იყო დავითის მამა?|ბოაზი|ყიში|იესე","Кто был отцом Давида?|Вооз|Кис|Иессей","Who was David's father?|Boaz|Kish|Jesse"],
[0,"ვინ იყო დავითის უახლოესი მეგობარი?|იონათანი|აბნერი|ნათანი","Кто был близким другом Давида?|Ионафан|Авенир|Нафан","Who was David's close friend?|Jonathan|Abner|Nathan"],
[1,"რომელ ქალაქში გააგზავნა ღმერთმა იონა?|სოდომში|ნინევიაში|დამასკოში","В какой город Бог послал Иону?|Содом|Ниневию|Дамаск","To which city did God send Jonah?|Sodom|Nineveh|Damascus"],
[2,"ვინ იქცა მარილის სვეტად?|სარა|რებეკა|ლოტის ცოლი","Кто превратился в соляной столп?|Сарра|Ревекка|Жена Лота","Who became a pillar of salt?|Sarah|Rebekah|Lot's wife"],
[0,"ვინ იყო იაკობის ტყუპი ძმა?|ესავი|ლაბანი|ისმაელი","Кто был братом-близнецом Иакова?|Исав|Лаван|Измаил","Who was Jacob's twin brother?|Esau|Laban|Ishmael"],
[1,"რა ნახა იაკობმა სიზმარში?|ნავი|კიბე|გვირგვინი","Что увидел Иаков во сне?|Корабль|Лестницу|Венец","What did Jacob see in his dream?|A ship|A ladder|A crown"],
[2,"რა აჩუქა იაკობმა იოსებს?|ბეჭედი|ხმალი|ჭრელი სამოსი","Что Иаков подарил Иосифу?|Перстень|Меч|Разноцветную одежду","What did Jacob give Joseph?|A ring|A sword|A coat of many colours"],
[0,"რომელი მოციქული იყო მებაჟე?|მათე|ანდრია|ფილიპე","Какой апостол был мытарем?|Матфей|Андрей|Филипп","Which apostle was a tax collector?|Matthew|Andrew|Philip"],
[1,"ვინ იყო პეტრეს ძმა?|იოანე|ანდრია|თომა","Кто был братом Петра?|Иоанн|Андрей|Фома","Who was Peter's brother?|John|Andrew|Thomas"],
[2,"რომელმა მოციქულმა მოითხოვა ნაჭრილობევის ნახვა?|პეტრემ|ფილიპემ|თომამ","Какой апостол хотел увидеть раны?|Пётр|Филипп|Фома","Which apostle wanted to see the wounds?|Peter|Philip|Thomas"],
[0,"რომელ დღეს აღდგა იესო?|მესამე|მეშვიდე|მეორმოცე","В какой день воскрес Иисус?|В третий|В седьмой|В сороковой","On which day did Jesus rise?|Third|Seventh|Fortieth"],
[1,"ვინ დაიბანა ხელები იესოს გასამართლებისას?|ჰეროდემ|პილატემ|ანამ","Кто умыл руки на суде над Иисусом?|Ирод|Пилат|Анна","Who washed his hands at Jesus' trial?|Herod|Pilate|Annas"],
[2,"ვინ ატარა იესოს ჯვარი?|ნიკოდემოსმა|ბარაბამ|სიმონ კვირინელმა","Кто нёс крест Иисуса?|Никодим|Варавва|Симон Киринеянин","Who carried Jesus' cross?|Nicodemus|Barabbas|Simon of Cyrene"],
[0,"ვინ იყო იოანე ნათლისმცემლის მამა?|ზაქარია|სვიმეონი|იოსები","Кто был отцом Иоанна Крестителя?|Захария|Симеон|Иосиф","Who was the father of John the Baptist?|Zechariah|Simeon|Joseph"],
[1,"ვინ აუწყა მარიამს იესოს შობა?|მიქაელმა|გაბრიელმა|ელისაბედმა","Кто возвестил Марии о рождении Иисуса?|Михаил|Гавриил|Елисавета","Who announced Jesus' birth to Mary?|Michael|Gabriel|Elizabeth"],
[2,"ვინ მივიდა ახალშობილ იესოსთან აღმოსავლეთიდან?|ვაჭრები|ჯარისკაცები|მოგვები","Кто пришёл к младенцу Иисусу с востока?|Купцы|Воины|Волхвы","Who came from the east to see the infant Jesus?|Merchants|Soldiers|Wise men"],
[0,"ვინ იყო პირველი ქრისტიანი მოწამე?|სტეფანე|იაკობი|პავლე","Кто был первым христианским мучеником?|Стефан|Иаков|Павел","Who was the first Christian martyr?|Stephen|James|Paul"],
[1,"რომელია ბიბლიის პირველი წიგნი?|გამოსვლა|დაბადება|ფსალმუნები","Какая первая книга Библии?|Исход|Бытие|Псалтирь","What is the first book of the Bible?|Exodus|Genesis|Psalms"],
[2,"რამდენი სახარებაა ახალ აღთქმაში?|2|3|4","Сколько Евангелий в Новом Завете?|2|3|4","How many Gospels are in the New Testament?|2|3|4"],
[0,"რა შექმნა ღმერთმა პირველ დღეს?|ნათელი|ზღვა|ადამიანი","Что Бог сотворил в первый день?|Свет|Море|Человека","What did God create on the first day?|Light|The sea|Man"],
[1,"რომელმა ცხოველმა აცდუნა ევა?|ლომმა|გველმა|მელამ","Кто обольстил Еву?|Лев|Змей|Лиса","Which creature tempted Eve?|Lion|Serpent|Fox"],
[2,"რომელი ნიშანი მისცა ღმერთმა ნოეს აღთქმად?|ვარსკვლავი|ღრუბელი|ცისარტყელა","Какое знамение завета Бог дал Ною?|Звезду|Облако|Радугу","What sign of the covenant did God give Noah?|A star|A cloud|A rainbow"],
[0,"ვინ იყო აბრაამის ძმისწული?|ლოტი|ნახორი|ელიეზერი","Кто был племянником Авраама?|Лот|Нахор|Елиезер","Who was Abraham's nephew?|Lot|Nahor|Eliezer"],
[1,"ვინ იყო ისაკის ცოლი?|სარა|რებეკა|ლეა","Кто был женой Исаака?|Сарра|Ревекка|Лия","Who was Isaac's wife?|Sarah|Rebekah|Leah"],
[2,"ვისთვის იმუშავა იაკობმა რახილის გამო?|ლოტისთვის|ესავისთვის|ლაბანისთვის","У кого Иаков работал ради Рахили?|У Лота|У Исава|У Лавана","For whom did Jacob work to marry Rachel?|Lot|Esau|Laban"],
[0,"ვინ იპოვა ჩვილი მოსე ნილოსში?|ფარაონის ასულმა|მირიამმა|ციპორამ","Кто нашёл младенца Моисея в Ниле?|Дочь фараона|Мариам|Сепфора","Who found baby Moses in the Nile?|Pharaoh's daughter|Miriam|Zipporah"],
[1,"რაზე ეწერა ათი მცნება?|გრაგნილზე|ქვის ფიცრებზე|ხის დაფაზე","На чём были написаны десять заповедей?|На свитке|На каменных скрижалях|На деревянной доске","What were the Ten Commandments written on?|A scroll|Stone tablets|A wooden board"],
[2,"რა კერპი გააკეთა ხალხმა სინას მთასთან?|ოქროს ლომი|ვერცხლის არწივი|ოქროს ხბო","Какого идола сделал народ у Синая?|Золотого льва|Серебряного орла|Золотого тельца","What idol did the people make at Sinai?|A golden lion|A silver eagle|A golden calf"],
[0,"ვინ დაეხმარა იერიქონში ისრაელელ მზვერავებს?|რახაბმა|დებორამ|დალილამ","Кто помог израильским разведчикам в Иерихоне?|Раав|Девора|Далида","Who helped the Israelite spies in Jericho?|Rahab|Deborah|Delilah"],
[1,"ვინ გაიგო სამსონის ძალის საიდუმლო?|რუთმა|დალილამ|ესთერმა","Кто выведал тайну силы Самсона?|Руфь|Далида|Есфирь","Who learned the secret of Samson's strength?|Ruth|Delilah|Esther"],
[2,"რით დაამარცხა დავითმა გოლიათი?|შუბით|მშვილდით|შურდულით","Чем Давид победил Голиафа?|Копьём|Луком|Пращой","What did David use to defeat Goliath?|A spear|A bow|A sling"],
[0,"ვინ სცხო დავითი მეფედ?|სამუელმა|ელიმ|ნათანმა","Кто помазал Давида на царство?|Самуил|Илий|Нафан","Who anointed David as king?|Samuel|Eli|Nathan"],
[1,"ვინ დაკარგა ქონება და შვილები, მაგრამ რწმენა შეინარჩუნა?|იონამ|იობმა|ლოტმა","Кто потерял имущество и детей, но сохранил веру?|Иона|Иов|Лот","Who lost his wealth and children but kept faith?|Jonah|Job|Lot"],
[2,"რამდენ ხანს იყო იონა თევზის მუცელში?|ერთ დღეს|შვიდ დღეს|სამ დღეს","Сколько Иона был во чреве рыбы?|Один день|Семь дней|Три дня","How long was Jonah inside the fish?|One day|Seven days|Three days"],
[0,"რომელმა წინასწარმეტყველმა იხილა ხმელი ძვლების ველი?|ეზეკიელმა|ამოსმა|ოსიამ","Какой пророк видел поле сухих костей?|Иезекииль|Амос|Осия","Which prophet saw the valley of dry bones?|Ezekiel|Amos|Hosea"],
[1,"ვინ დაბრუნდა იერუსალიმის კედლების აღსადგენად?|დანიელი|ნეემია|იერემია","Кто вернулся восстанавливать стены Иерусалима?|Даниил|Неемия|Иеремия","Who returned to rebuild Jerusalem's walls?|Daniel|Nehemiah|Jeremiah"],
[2,"ვინ იყო იოანე ნათლისმცემლის დედა?|ანა|მარიამი|ელისაბედი","Кто была матерью Иоанна Крестителя?|Анна|Мария|Елисавета","Who was the mother of John the Baptist?|Anna|Mary|Elizabeth"],
[0,"სად დააწვინეს ახალშობილი იესო?|ბაგაში|აკვანში|საწოლზე","Куда положили новорождённого Иисуса?|В ясли|В колыбель|На ложе","Where was the newborn Jesus laid?|In a manger|In a cradle|On a bed"],
[1,"რას ეწეოდნენ პეტრე და ანდრია?|მწყემსობას|თევზაობას|დურგლობას","Чем занимались Пётр и Андрей?|Пасли овец|Ловили рыбу|Плотничали","What was the work of Peter and Andrew?|Shepherding|Fishing|Carpentry"],
[2,"რომელ ქადაგებაშია „ნეტარებანი“?|ტაძრის|ნავის|მთაზე","В какой проповеди звучат Заповеди блаженства?|В храмовой|С лодки|Нагорной","In which sermon are the Beatitudes?|In the temple|From the boat|On the Mount"],
[0,"ვინ დაეხმარა გზაზე დაჭრილ კაცს იესოს იგავში?|სამარიელი|მღვდელი|ლევიტელი","Кто помог раненому в притче Иисуса?|Самарянин|Священник|Левит","Who helped the wounded man in Jesus' parable?|A Samaritan|A priest|A Levite"],
[1,"რომელი შვილი დაბრუნდა შინ იგავში?|უფროსი|უძღები|ნაშვილები","Какой сын вернулся домой в притче?|Старший|Блудный|Приёмный","Which son came home in the parable?|The elder|The prodigal|The adopted"],
[2,"რას ეძებდა მწყემსი იგავში?|ვერცხლს|განძს|დაკარგულ ცხვარს","Что искал пастух в притче?|Монету|Клад|Пропавшую овцу","What did the shepherd search for in the parable?|A coin|A treasure|A lost sheep"],
[0,"რით შევიდა იესო იერუსალიმში?|სახედრით|ცხენით|ეტლით","На ком Иисус въехал в Иерусалим?|На осле|На коне|На колеснице","How did Jesus ride into Jerusalem?|On a donkey|On a horse|In a chariot"],
[1,"სად ლოცულობდა იესო შეპყრობამდე?|ედემში|გეთსიმანიაში|კანაში","Где молился Иисус перед арестом?|В Эдеме|В Гефсимании|В Кане","Where did Jesus pray before his arrest?|Eden|Gethsemane|Cana"],
[2,"რა ერქვა ადგილს, სადაც იესო ჯვარს აცვეს?|სინა|თაბორი|გოლგოთა","Как называлось место распятия?|Синай|Фавор|Голгофа","What was the place of the crucifixion called?|Sinai|Tabor|Golgotha"],
[0,"რომელ კუნძულზე იხილა იოანემ გამოცხადება?|პატმოსზე|კვიპროსზე|კრეტაზე","На каком острове Иоанн получил Откровение?|Патмос|Кипр|Крит","On which island did John receive the Revelation?|Patmos|Cyprus|Crete"],
[1,"ვინ ცოცხლობდა ყველაზე დიდხანს?|ადამი|მათუსალა|ნოე","Кто прожил дольше всех?|Адам|Мафусаил|Ной","Who lived the longest?|Adam|Methuselah|Noah"],
[2,"რამდენი წელი იცოცხლა მათუსალამ?|930|950|969","Сколько лет прожил Мафусаил?|930|950|969","How many years did Methuselah live?|930|950|969"],
[0,"ვინ იყო მოსეს სიმამრი?|იეთრო|ლაბანი|ბალაამი","Кто был тестем Моисея?|Иофор|Лаван|Валаам","Who was Moses' father-in-law?|Jethro|Laban|Balaam"],
[1,"რომელი ქალაქიდან გამოვიდა აბრაამი?|ბაბილონიდან|ურიდან|ნინევიიდან","Из какого города вышел Авраам?|Вавилон|Ур|Ниневия","Which city did Abraham come from?|Babylon|Ur|Nineveh"],
[2,"რომელ მთებზე გაჩერდა კიდობანი?|სინას|ლიბანის|არარატის","На каких горах остановился ковчег?|Синайских|Ливанских|Араратских","On which mountains did the ark come to rest?|Sinai|Lebanon|Ararat"],
[0,"რომელი მსაჯული იყო ცაცია?|ეჰუდი|გედეონი|იფთახი","Какой судья был левшой?|Аод|Гедеон|Иеффай","Which judge was left-handed?|Ehud|Gideon|Jephthah"],
[1,"რომელმა მეფემ იხილა წარწერა კედელზე?|ნაბუქოდონოსორმა|ბალთაზარმა|კიროსმა","Какой царь увидел надпись на стене?|Навуходоносор|Валтасар|Кир","Which king saw the writing on the wall?|Nebuchadnezzar|Belshazzar|Cyrus"],
[2,"ვინ შეცვალა იუდა მოციქულთა შორის?|ბარნაბამ|სილამ|მატათამ","Кто заменил Иуду среди апостолов?|Варнава|Сила|Матфий","Who replaced Judas among the apostles?|Barnabas|Silas|Matthias"],
[0,"ვინ იყო საულის მამა?|ყიში|იესე|ელკანა","Кто был отцом Саула?|Кис|Иессей|Елкана","Who was Saul's father?|Kish|Jesse|Elkanah"],
[1,"რომელმა წინასწარმეტყველმა ამხილა დავითი?|გადმა|ნათანმა|სამუელმა","Какой пророк обличил Давида?|Гад|Нафан|Самуил","Which prophet rebuked David?|Gad|Nathan|Samuel"],
[2,"ვინ იყო მეფე აქაბის ცოლი?|ათალია|მიქალი|იზებელი","Кто был женой царя Ахава?|Гофолия|Мелхола|Иезавель","Who was King Ahab's wife?|Athaliah|Michal|Jezebel"],
[0,"რომელი სარდალი განკურნა ელისემ კეთრისგან?|ნაამანი|სისარა|ჰოლოფერნე","Какого военачальника Елисей исцелил от проказы?|Неемана|Сисару|Олоферна","Which commander did Elisha heal of leprosy?|Naaman|Sisera|Holofernes"],
[1,"რომელ კუნძულზე აღმოჩნდა პავლე გემის დაღუპვის შემდეგ?|კვიპროსზე|მალტაზე|კრეტაზე","На каком острове оказался Павел после кораблекрушения?|Кипр|Мальта|Крит","On which island did Paul land after the shipwreck?|Cyprus|Malta|Crete"],
[2,"ვის მოკვეთა ყური პეტრემ?|კაიაფას|ბარაბას|მალქოსს","Кому Пётр отсёк ухо?|Каиафе|Варавве|Малху","Whose ear did Peter cut off?|Caiaphas|Barabbas|Malchus"],
[0,"ვინ იყო იაკობის პირველი ცოლი?|ლეა|რახილი|ბილჰა","Кто был первой женой Иакова?|Лия|Рахиль|Валла","Who was Jacob's first wife?|Leah|Rachel|Bilhah"],
[1,"ვინ იყო იოსების უმცროსი ძმა?|ლევი|ბენიამინი|დანი","Кто был младшим братом Иосифа?|Левий|Вениамин|Дан","Who was Joseph's youngest brother?|Levi|Benjamin|Dan"],
[2,"სად ეწოდათ მოწაფეებს პირველად ქრისტიანები?|იერუსალიმში|რომში|ანტიოქიაში","Где учеников впервые назвали христианами?|В Иерусалиме|В Риме|В Антиохии","Where were disciples first called Christians?|Jerusalem|Rome|Antioch"],
[0,"ვინ იყო ბოაზის ცოლი?|რუთი|ნოემი|ორფა","Кто был женой Вооза?|Руфь|Ноеминь|Орфа","Who was Boaz's wife?|Ruth|Naomi|Orpah"],
[1,"რამდენი ვაჟი ჰყავდა ნოეს?|2|3|4","Сколько сыновей было у Ноя?|2|3|4","How many sons did Noah have?|2|3|4"],
[2,"რომელი ქალაქისკენ მიმავალს გამოეცხადა იესო სავლეს?|ტარსოსისკენ|იერიქონისკენ|დამასკოსკენ","По дороге в какой город Иисус явился Савлу?|Тарс|Иерихон|Дамаск","On the road to which city did Jesus appear to Saul?|Tarsus|Jericho|Damascus"],
[0,"რა ერქვა აბრაამს თავდაპირველად?|აბრამი|ნახორი|თერახი","Как прежде звали Авраама?|Аврам|Нахор|Фарра","What was Abraham first called?|Abram|Nahor|Terah"],
[1,"ვინ იყო ისმაელის დედა?|სარა|აგარი|ქეტურა","Кто была матерью Измаила?|Сарра|Агарь|Хеттура","Who was Ishmael's mother?|Sarah|Hagar|Keturah"],
[2,"ვინ იყო მოსეს და?|დებორა|ხულდა|მირიამი","Кто была сестрой Моисея?|Девора|Олдама|Мариам","Who was Moses' sister?|Deborah|Huldah|Miriam"],
[0,"რომელი მთიდან დაინახა მოსემ აღთქმული ქვეყანა?|ნებოდან|კარმელიდან|თაბორიდან","С какой горы Моисей увидел обетованную землю?|Нево|Кармил|Фавор","From which mountain did Moses see the promised land?|Nebo|Carmel|Tabor"],
[1,"რამდენი წელი იარა ისრაელმა უდაბნოში?|20|40|70","Сколько лет Израиль странствовал по пустыне?|20|40|70","How many years did Israel wander in the wilderness?|20|40|70"],
[2,"რამდენი კაცით დაამარცხა გედეონმა მიდიანელები?|1000|10000|300","Со сколькими воинами Гедеон победил мадианитян?|1000|10000|300","With how many men did Gideon defeat Midian?|1000|10000|300"],
[0,"რომელი ქალი იყო ისრაელის მსაჯული?|დებორა|აბიგაილი|ანა","Какая женщина была судьёй Израиля?|Девора|Авигея|Анна","Which woman was a judge of Israel?|Deborah|Abigail|Hannah"],
[1,"რომელ მღვდელთან იზრდებოდა სამუელი?|აარონთან|ელისთან|ცადოკთან","У какого священника рос Самуил?|У Аарона|У Илия|У Садока","Which priest raised Samuel?|Aaron|Eli|Zadok"],
[2,"რომელი ვაჟი აუჯანყდა დავითს?|სოლომონი|ამნონი|აბესალომი","Какой сын восстал против Давида?|Соломон|Амнон|Авессалом","Which son rebelled against David?|Solomon|Amnon|Absalom"],
[0,"ვინ იყო სოლომონის დედა?|ბათშება|მიქალი|აბიგაილი","Кто была матерью Соломона?|Вирсавия|Мелхола|Авигея","Who was Solomon's mother?|Bathsheba|Michal|Abigail"],
[1,"რომელი დედოფალი ესტუმრა სოლომონს?|ეგვიპტის|საბას|სპარსეთის","Какая царица посетила Соломона?|Египетская|Савская|Персидская","Which queen visited Solomon?|Of Egypt|Of Sheba|Of Persia"],
[2,"რომელ მთაზე დაუპირისპირდა ილია ბაალის წინასწარმეტყველებს?|სინაზე|ჰერმონზე|კარმელზე","На какой горе Илия состязался с пророками Ваала?|Синай|Ермон|Кармил","On which mountain did Elijah face the prophets of Baal?|Sinai|Hermon|Carmel"],
[0,"ვინ გახდა ილიას მემკვიდრე?|ელისე|გეხაზი|ობადია","Кто стал преемником Илии?|Елисей|Гиезий|Авдий","Who succeeded Elijah?|Elisha|Gehazi|Obadiah"],
[1,"რომელმა ცხოველმა ილაპარაკა ბალაამთან?|აქლემმა|სახედარმა|ცხენმა","Какое животное заговорило с Валаамом?|Верблюд|Ослица|Конь","Which animal spoke to Balaam?|A camel|A donkey|A horse"],
[2,"რომელმა სპარსთა მეფემ დააბრუნა ებრაელები?|დარიოსმა|ქსერქსემ|კიროსმა","Какой персидский царь отпустил иудеев домой?|Дарий|Ксеркс|Кир","Which Persian king let the Jews return?|Darius|Xerxes|Cyrus"],
[0,"ვინ იყო ესთერის ნათესავი და აღმზრდელი?|მორდოქაი|ჰამანი|ეზრა","Кто был родственником и воспитателем Есфири?|Мардохей|Аман|Ездра","Who was Esther's relative and guardian?|Mordecai|Haman|Ezra"],
[1,"რა უწოდა ნაბუქოდონოსორმა დანიელს?|შადრაქი|ბელტეშაცარი|აბედნეგო","Какое имя дали Даниилу в Вавилоне?|Седрах|Валтасар|Авденаго","What Babylonian name was Daniel given?|Shadrach|Belteshazzar|Abednego"],
[2,"რომელი წინასწარმეტყველი იყო მწყემსი თეკოადან?|მიქა|იოელი|ამოსი","Какой пророк был пастухом из Фекои?|Михей|Иоиль|Амос","Which prophet was a shepherd from Tekoa?|Micah|Joel|Amos"],
[0,"რომელ წინასწარმეტყველს ჰყავდა მწერალი ბარუქი?|იერემიას|ესაიას|ეზეკიელს","У какого пророка был писец Варух?|Иеремии|Исаии|Иезекииля","Which prophet had Baruch as his scribe?|Jeremiah|Isaiah|Ezekiel"],
[1,"ვინ მივიდა იესოსთან ღამით?|ზაქე|ნიკოდემოსი|იაიროსი","Кто приходил к Иисусу ночью?|Закхей|Никодим|Иаир","Who came to Jesus by night?|Zacchaeus|Nicodemus|Jairus"],
[2,"რომელ ჭასთან ესაუბრა იესო სამარიელ ქალს?|აბრაამის|ისაკის|იაკობის","У чьего колодца Иисус говорил с самарянкой?|Авраама|Исаака|Иакова","At whose well did Jesus speak with the Samaritan woman?|Abraham's|Isaac's|Jacob's"],
[0,"რომელმა და-ძმამ მიიღო სტუმრად იესო ბეთანიაში?|მართამ, მარიამმა და ლაზარემ|პეტრემ და ანდრიამ|იაკობმა და იოანემ","Кто принимал Иисуса в Вифании?|Марфа, Мария и Лазарь|Пётр и Андрей|Иаков и Иоанн","Which family welcomed Jesus in Bethany?|Martha, Mary and Lazarus|Peter and Andrew|James and John"],
[1,"ვინ იყვნენ ზებედეს ვაჟები?|პეტრე და ანდრია|იაკობი და იოანე|ფილიპე და ბართლომე","Кто были сыновьями Зеведея?|Пётр и Андрей|Иаков и Иоанн|Филипп и Варфоломей","Who were the sons of Zebedee?|Peter and Andrew|James and John|Philip and Bartholomew"],
[2,"რომელ დღესასწაულზე გადმოვიდა სულიწმიდა?|პასექზე|კარვობაზე|ორმოცდაათობაზე","В какой праздник сошёл Святой Дух?|На Пасху|В праздник Кущей|В Пятидесятницу","At which feast did the Holy Spirit come?|Passover|Tabernacles|Pentecost"],
[0,"ვინ იყო მაღალი მღვდელმთავარი იესოს გასამართლებისას?|კაიაფა|გამალიელი|ზაქარია","Кто был первосвященником во время суда над Иисусом?|Каиафа|Гамалиил|Захария","Who was high priest at Jesus' trial?|Caiaphas|Gamaliel|Zechariah"],
[1,"ვინ დაკრძალა იესო თავის სამარხში?|ნათანაელმა|იოსებ არიმათიელმა|სიმონ კვირინელმა","Кто похоронил Иисуса в своей гробнице?|Нафанаил|Иосиф Аримафейский|Симон Киринеянин","Who buried Jesus in his own tomb?|Nathanael|Joseph of Arimathea|Simon of Cyrene"],
[2,"ვის გამოეცხადა აღმდგარი იესო პირველად იოანეს სახარებით?|პეტრეს|თომას|მარიამ მაგდალელს","Кому первому явился воскресший Иисус по Иоанну?|Петру|Фоме|Марии Магдалине","To whom did the risen Jesus first appear in John?|Peter|Thomas|Mary Magdalene"],
[0,"ვინ იყო პავლეს ახალგაზრდა მოწაფე, რომელსაც ორი ეპისტოლე მისწერა?|ტიმოთე|ფილიმონი|აპოლოსი","Какому ученику Павел написал два послания?|Тимофею|Филимону|Аполлосу","To which young disciple did Paul write two letters?|Timothy|Philemon|Apollos"],
[1,"ვინ იყო ადამისა და ევას მესამე ვაჟი?|ენოსი|სეთი|ენოქი","Как звали третьего сына Адама и Евы?|Енос|Сиф|Енох","Who was Adam and Eve's third son?|Enosh|Seth|Enoch"],
[2,"ვინ წაიყვანა ღმერთმა ისე, რომ სიკვდილი არ უნახავს?|ნოე|ლამექი|ენოქი","Кого Бог взял, так что он не увидел смерти?|Ноя|Ламеха|Еноха","Who was taken by God without seeing death?|Noah|Lamech|Enoch"],
[0,"ვინ იყო აბრაამის მამა?|თერახი|ნახორი|ჰარანი","Кто был отцом Авраама?|Фарра|Нахор|Аран","Who was Abraham's father?|Terah|Nahor|Haran"],
[1,"რომელმა მეფე-მღვდელმა აკურთხა აბრაამი?|აბიმელექმა|მელქისედეკმა|ფარაონმა","Какой царь и священник благословил Авраама?|Авимелех|Мелхиседек|Фараон","Which priest-king blessed Abraham?|Abimelech|Melchizedek|Pharaoh"],
[2,"რაში გაცვალა ესავმა პირმშოობა?|პურის ტომარაში|ოქროში|ოსპის შეჭამანდში","За что Исав продал первородство?|За мешок зерна|За золото|За чечевичную похлёбку","For what did Esau sell his birthright?|A sack of grain|Gold|Lentil stew"],
[0,"ვისმა ცოლმა დასდო ბრალი იოსებს?|ფოტიფარის|ფარაონის|მერიქიფეს","Чья жена оклеветала Иосифа?|Потифара|Фараона|Виночерпия","Whose wife falsely accused Joseph?|Potiphar's|Pharaoh's|The cupbearer's"],
[1,"ვინ იყო მოსეს ცოლი?|მირიამი|ციპორა|ასენეთი","Кто был женой Моисея?|Мариам|Сепфора|Асенефа","Who was Moses' wife?|Miriam|Zipporah|Asenath"],
[2,"რომელი იყო ეგვიპტის ბოლო სასჯელი?|სიბნელე|კალია|პირმშოთა სიკვდილი","Какая казнь Египта была последней?|Тьма|Саранча|Смерть первенцев","What was the last plague of Egypt?|Darkness|Locusts|Death of the firstborn"],
[0,"რომელი დღესასწაული დაწესდა ეგვიპტიდან გამოსვლისას?|პასექი|ფურიმი|განახლება","Какой праздник установлен при исходе из Египта?|Пасха|Пурим|Обновление","Which feast began with the Exodus?|Passover|Purim|Dedication"],
[1,"რომელი მდინარე გადალახა ისრაელმა ქანაანში შესასვლელად?|ნილოსი|იორდანე|ევფრატი","Какую реку перешёл Израиль, входя в Ханаан?|Нил|Иордан|Евфрат","Which river did Israel cross into Canaan?|Nile|Jordan|Euphrates"],
[2,"რომელი ტომი მსახურობდა სამღვდელო საქმეში?|იუდას|დანის|ლევის","Какое колено несло священническое служение?|Иудино|Даново|Левиино","Which tribe served in the priesthood?|Judah|Dan|Levi"],
[0,"ვინ მოიპარა იერიქონის ნადავლი?|აქანი|გედეონი|აქაბი","Кто взял заклятую добычу в Иерихоне?|Ахан|Гедеон|Ахав","Who stole the devoted spoil from Jericho?|Achan|Gideon|Ahab"],
[1,"რა შესთხოვა სოლომონმა ღმერთს?|სიმდიდრე|სიბრძნე|დღეგრძელობა","Что Соломон попросил у Бога?|Богатство|Мудрость|Долголетие","What did Solomon ask God for?|Riches|Wisdom|Long life"],
[2,"ვინ კვებავდა ილიას ხევთან?|მტრედები|არწივები|ყორნები","Кто кормил Илию у потока?|Голуби|Орлы|Вороны","Who fed Elijah by the brook?|Doves|Eagles|Ravens"],
[0,"რომელ მდინარეში განიბანა ნაამანი შვიდჯერ?|იორდანეში|აბანაში|ტიგროსში","В какой реке Нееман окунулся семь раз?|Иордан|Авана|Тигр","In which river did Naaman wash seven times?|Jordan|Abana|Tigris"],
[1,"რომელმა წინასწარმეტყველმა იხილა უფალი ტახტზე და სერაფიმები?|იერემიამ|ესაიამ|იოელმა","Какой пророк видел Господа на престоле и серафимов?|Иеремия|Исаия|Иоиль","Which prophet saw the Lord enthroned with seraphim?|Jeremiah|Isaiah|Joel"],
[2,"რომელმა წინასწარმეტყველმა მიუთითა ბეთლემზე, როგორც მესიის ქალაქზე?|ამოსმა|ნაუმმა|მიქამ","Какой пророк назвал Вифлеем городом Мессии?|Амос|Наум|Михей","Which prophet named Bethlehem as the Messiah's town?|Amos|Nahum|Micah"],
[0,"რომელმა მეფემ ჩააგდებინა სამი ჭაბუკი ცეცხლის ღუმელში?|ნაბუქოდონოსორმა|დარიოსმა|ბალთაზარმა","Какой царь бросил трёх отроков в печь?|Навуходоносор|Дарий|Валтасар","Which king threw three young men into the furnace?|Nebuchadnezzar|Darius|Belshazzar"],
[1,"რომელი მეფის დროს დაიბადა იესო?|პილატეს|ჰეროდეს|ნერონის","При каком царе родился Иисус?|Пилате|Ироде|Нероне","Under which king was Jesus born?|Pilate|Herod|Nero"],
[2,"სად გაიქცა წმიდა ოჯახი ჰეროდესგან?|სირიაში|ბაბილონში|ეგვიპტეში","Куда бежало святое семейство от Ирода?|В Сирию|В Вавилон|В Египет","Where did the holy family flee from Herod?|Syria|Babylon|Egypt"],
[0,"რამდენი წლის იყო იესო, როცა ტაძარში მოძღვრებთან საუბრობდა?|12|10|15","Сколько лет было Иисусу, когда он беседовал с учителями в храме?|12|10|15","How old was Jesus when he spoke with the teachers in the temple?|12|10|15"],
[1,"ვინ მოითხოვა იოანე ნათლისმცემლის თავი?|მართამ|ჰეროდიადას ასულმა|პილატეს ცოლმა","Кто попросил голову Иоанна Крестителя?|Марфа|Дочь Иродиады|Жена Пилата","Who asked for the head of John the Baptist?|Martha|Herodias's daughter|Pilate's wife"],
[2,"რომელ მოციქულს უთხრა იესომ, რომ კლდე იყო?|იოანეს|ანდრიას|პეტრეს","Какого апостола Иисус назвал камнем?|Иоанна|Андрея|Петра","Which apostle did Jesus call the rock?|John|Andrew|Peter"],
[0,"ვისკენ არის მიმართული ლოცვა „მამაო ჩვენო“?|მამისკენ|მოსესკენ|ანგელოზებისკენ","К кому обращена молитва «Отче наш»?|К Отцу|К Моисею|К ангелам","To whom is the Lord's Prayer addressed?|The Father|Moses|The angels"],
[1,"რომელმა ბრმამ შესძახა იესოს იერიქონთან?|მალქოსმა|ბარტიმემ|კორნელიუსმა","Какой слепой взывал к Иисусу у Иерихона?|Малх|Вартимей|Корнилий","Which blind man called to Jesus near Jericho?|Malchus|Bartimaeus|Cornelius"],
[2,"ვინ იყო პირველი წარმართი ასისთავი, რომელიც პეტრემ მონათლა?|იულიუსი|ფესტუსი|კორნელიუსი","Какого сотника из язычников крестил Пётр?|Юлия|Феста|Корнилия","Which Gentile centurion did Peter baptize?|Julius|Festus|Cornelius"],
[0,"ვინ იყო პავლეს თანამგზავრი პირველ სამისიონერო მოგზაურობაში?|ბარნაბა|ტიტე|ონესიმე","Кто сопровождал Павла в первом путешествии?|Варнава|Тит|Онисим","Who travelled with Paul on his first journey?|Barnabas|Titus|Onesimus"],
[1,"ვინ იყო პავლესთან ერთად ფილიპეს საპყრობილეში?|ტიმოთე|სილა|ლუკა","Кто был с Павлом в темнице в Филиппах?|Тимофей|Сила|Лука","Who was with Paul in the Philippi prison?|Timothy|Silas|Luke"],
[2,"რომელი მახარებელი იყო ექიმი?|მარკოზი|მათე|ლუკა","Какой евангелист был врачом?|Марк|Матфей|Лука","Which Gospel writer was a physician?|Mark|Matthew|Luke"],
[0,"რომელ წიგნშია აღწერილი ეკლესიის დასაწყისი?|საქმეებში|რომაელთაში|ებრაელთაში","Какая книга описывает начало Церкви?|Деяния|Римлянам|Евреям","Which book tells how the Church began?|Acts|Romans|Hebrews"]
];

const $ = id => document.getElementById(id);
const all = s => document.querySelectorAll(s);
let lang = "ka", v = 0, n = 0, score = 0, picked = null;
const count = document.createElement("p");
$("q").before(count);
// easy: 50, medium: 100, hard: up to 250 (harder ones first)
const POOLS = [Q.slice(0, 50), Q.slice(0, 100), Q.slice(100).concat(Q.slice(0, 100)).slice(0, 250)];
let level = 0, pool = POOLS[0];
const bar = document.createElement("div");
bar.className = "levels";
POOLS.forEach((p, k) => {
  const b = document.createElement("button");
  b.onclick = () => { level = k; pool = p; n = 0; score = 0; picked = null; render(); };
  bar.append(b);
});
count.before(bar);

function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  all("[data-t]").forEach(e => e.textContent = t[e.dataset.t]);
  $("verse").textContent = t.verses[v][0];
  $("ref").textContent = t.verses[v][1];
  $("list").replaceChildren(...t.list.map(x => Object.assign(document.createElement("li"), {textContent: x})));
  [...bar.children].forEach((b, k) => {
    b.textContent = t.levels[k] + " (" + POOLS[k].length + ")";
    b.setAttribute("aria-pressed", k === level);
  });
  const done = n === pool.length;
  count.textContent = done ? "" : (n + 1) + "/" + pool.length;
  $("msg").textContent = "";
  $("go").hidden = !done && picked === null;
  $("go").textContent = done ? t.again : n === pool.length - 1 ? t.result : t.next;
  if (done) {
    $("q").textContent = t.score + score + " / " + pool.length;
    $("opts").replaceChildren();
    if (pool.length >= 100 && pool.length - score <= 10) $("msg").textContent = t.master;
    return;
  }
  const right = pool[n][0];
  const [q, ...answers] = pool[n][{ka:1, ru:2, en:3}[lang]].split("|");
  $("q").textContent = q;
  if (picked !== null) $("msg").textContent = picked === right ? t.yes : t.no + answers[right];
  $("opts").replaceChildren(...answers.map((text, k) => {
    const b = Object.assign(document.createElement("button"), {className: "opt", textContent: text, disabled: picked !== null});
    if (picked !== null && k === right) b.classList.add("good");
    if (picked === k && k !== right) b.classList.add("bad");
    b.onclick = () => { picked = k; if (k === right) score++; render(); };
    return b;
  }));
}

$("next").onclick = () => { v = (v + 1) % T.ka.verses.length; render(); };
$("go").onclick = () => {
  if (n === pool.length) { n = 0; score = 0; } else n++;
  picked = null;
  render();
};
all("nav button").forEach(b => b.onclick = () => {
  all("nav button").forEach(x => x.setAttribute("aria-pressed", x === b));
  ["bible","quiz"].forEach(id => $(id).hidden = id !== b.dataset.tab);
});
function menu(open) { $("langs").hidden = !open; $("globe").setAttribute("aria-expanded", open); }
$("globe").onclick = () => menu($("langs").hidden);
all("[data-lang]").forEach(b => b.onclick = () => { lang = b.dataset.lang; menu(false); render(); });
render();
