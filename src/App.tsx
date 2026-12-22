import {ArticleBlock, Chapter, MapBoxContainer} from "./components/Chapter";
import {Map} from "./components/Map.tsx";
import {CircleMarker, ImageOverlay, Tooltip, GeoJSON} from "react-leaflet";
import {RotatedImageOverlay} from "./components/RotatedImageOverlay.tsx";

import map1899 from './assets/maps/1899.jpg';
import map1920 from './assets/maps/1920.jpg';
import map1935 from './assets/maps/1935.png';
import map1970 from './assets/maps/1970.jpg';
import lezhStreet from "./assets/geo/lezh.json";
import ivanovoBounds from "./assets/geo/ivanovo.json";


function App() {
  return (
    <>
      <Chapter>
        <header>
          <h1>Как в Иваново улицы считали</h1>
          <section style={{ marginTop: "calc(var(--gap-base)*1)"}}>
            <p>Анна Логинова</p>
            <p>22 декабря 2026</p>
          </section>
          <section style={{ marginBlock: "calc(var(--gap-base)*2)"}}>
            <img src={"https://pastvu.com/_p/d/z/5/c/z5c7q702q936p1sikc.jpg"} style={{width: "100%"}} />
            <p className={"source"}>Автор: <a href={"https://pastvu.com/p/2364341"} target={"_blank"}>Костенко Георгий</a>. Кинотеатр «Современник», 1980</p>
          </section>
          <section>
            <p>
              За более чем вековую историю Иваново пережило многое, и эта долгая история отпечатана прямо на его улицах.
              Кроме архитектуры разных периодов и стилей, внимание нужно обратить на сами названия, многие из которых
              за последние 150 лет изменились дважды. Охватить всё Иваново в одном проекте нереально: проще пересказать
              историю начала 20-го века.
            </p>
            <p style={{ marginTop: "calc(var(--gap-base)*2)", fontSize: "1.5rem"}}>
              Я изучила 3 ивановских микрорайона, о которых мне рассказывали родители, и на их примере покажу,
              как в Иванове умеют считать и сохраняют память о двух революциях прошлого века.
            </p>
          </section>
        </header>
      </Chapter>
      <main>
        <Chapter>
          <ArticleBlock>
            <p>
              Многие воспитанные на восточнославянском фольклоре дети боятся бабайку — страшного монстра, который
              приходит по ночам к непослушным ребятам. В таком образе бабайка появляется даже в современных мультфильмах,
              например в <a href={"https://www.ivi.ru/watch/sinij-traktor/488552"} target={"_blank"}>«Синем тракторе»</a>.
              Ивановские же ребята бабаек не боятся — они с ними играют:
              на <a href={"https://rk37.ru/articles/2019/12/19/a_ya_ivanovca_uznayu_po_babayke_"} target={"_blank"}>ивановском диалекте</a> «бабайка»
              — это небольшая ёмкость, формочка для песка.
            </p>
            <p>
              Я родилась и выросла в Московской области, но о бабайках знала и никогда их не боялась: мои родители
              из Иванова и, переехав в Подмосковье за несколько лет до моего рождения, привезли бабайки с собой и передали мне.
            </p>
          </ArticleBlock>
          <ArticleBlock>
            <p>
              Иваново — город с историей. Как его только ни называют: «город невест», «ситцевая столица»,
              «русский Манчестер», «родина первого Совета»… Для меня оно всегда было немного особенным:
              во-первых, там не боялись бабаек, во-вторых, там жили бабушки и дедушки, в-третьих,
              меня всегда озадачивало название местных улиц, в-четвёртых, я никак не могла там сориентироваться.
            </p>
            <p>
              Меня поражало, что на соседней улице с многоэтажным домом мог быть покосившийся одноэтажный с резными
              ставнями, следом — новенький двухэтажный таунхаус, а за поворотом опять возникал многоквартирный дом.
              Изучая город уже во взрослом возрасте, я поняла, почему не научилась ориентироваться в нём: в Иванове
              нет явного центра. Административный квартал находится в гуще разномастных строений, а город в целом —
              лоскутное одеяло архитектурных стилей и эпох, частных и многоквартирных домов.
            </p>
            <p>
              Неудивительно, что я блуждала в городе. Папа, например, ориентировался в городе по кинотеатрам,
              а мама — по институтам. Вот карта города за её авторством:
            </p>
            <img src={"mmap.png"} style={{width: '100%'}} />
          </ArticleBlock>
        </Chapter>

        <Chapter title={"Предыстория"}>
          <ArticleBlock>
            <p>
              Во время Великой Отечественной войны Иваново было в тылу: его не бомбили, в нём не было боёв, в город
              эвакуировали производства из западной части страны. В послевоенный период его не стоили заново,
              а расширяли: город поглощал соседние сельские поселения, засасывая в себя когда-то окраинный частный сектор.
              Так и образовалось всегда поражавшее меня соседство хрущёвок и одноэтажных домов с резными ставнями.
            </p>
          </ArticleBlock>
          <ArticleBlock>
            <p>
              Современное Иваново — своеобразный отпечаток революций начала 20-го века: многие крупные улицы названы
              в честь событий 1905–1918 или революционеров, отличившихся большевиков и просто героев. Но так было не всегда.
            </p>
          </ArticleBlock>

          <MapBoxContainer title={"1899"}>
            <Map center={[56.983569, 40.982358]} zoom={14} bounds={[[56.923071, 40.825327], [57.070560, 41.112265]]}>
              <ImageOverlay
                  url={map1899}
                  bounds={[[56.976479, 40.908245], [57.031673, 41.023128]]}
                  opacity={0.8}
                  zIndex={1}
              />
              <CircleMarker center={[56.983569, 40.982358]} radius={4} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0,
              }}>
                <Tooltip permanent={true} direction={"bottom"} offset={[0, 7]}>ТЦ «Тополь»</Tooltip>
              </CircleMarker>
              <CircleMarker center={[56.992676, 40.986301]} radius={4} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0,
              }}>
                <Tooltip permanent={true} direction={"top"} offset={[0, -7]}>Лежневская улица</Tooltip>
              </CircleMarker>
              <GeoJSON
                data={lezhStreet}
                style={{color: "var(--background-color)", weight: 3}}
              />
              <GeoJSON
                  data={ivanovoBounds}
                  style={{color: "var(--background-color)", weight: 1, fillOpacity: 0}}
              />
            </Map>
            <div className={"map-box-scrollable-content"}>
              <ArticleBlock>
                <p>
                  На карте рубежа 19 и 20 веков южная граница проходила по кварталу, где сейчас стоит ТЦ «Тополь», —
                  в 1,4 км от начала Лежневской улицы. Это магистраль, сохранившая название с дореволюционных времён.
                </p>
                <p>
                  Южнее «Тополя» вытные мещанские земли — участки общественной городской земли, которые делились на между
                  членами городского мещанского сообщества. Хоть это и часть городских земель, участки использовали
                  для сельского хозяйства и огородничества.
                </p>
                <p>
                  В Иваново-Вознесенске первой половины 19-го века улицы <a href="https://ivgazeta.ru/article/2024/12/01/imya_na_karte" target="_blank">назывались</a> по
                  фамилиям домовладельцев, чьими домами они начинались или отличались, а дома не имели номеров:
                  жители ориентировались по фамилиям домовладельцев. Во второй половине века некоторые улицы
                  переименовали в честь представителей дома Романовых или по церковно-религиозным ориентирам.
                  Так появились Часовенная, Екатерининская, Михайловская и другие.
                  Не все названия приживались среди горожан, и некоторые улицы на карте подписаны альтернативными названиями.
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>

          <MapBoxContainer title={"1920"}>
            <Map bounds={[[56.923071, 40.825327], [57.070560, 41.112265]]} center={[56.992389, 40.981255]} zoom={14}>
              <RotatedImageOverlay
                  url={map1920}
                  topLeft={[57.062316, 40.905345]}
                  topRight={[57.049864, 41.056829]}
                  bottomLeft={[56.955539, 40.878992]}
                  opacity={0.8}
                  zIndex={1}
              />
              <CircleMarker center={[56.983569, 40.982358]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"bottom"} offset={[0, 10]}>ТЦ «Тополь»</Tooltip>
              </CircleMarker>
              <GeoJSON
                  data={ivanovoBounds}
                  style={{color: "var(--background-color)", weight: 1, fillOpacity: 0}}
              />
            </Map>
            <div className={"map-box-scrollable-content"}>
              <ArticleBlock>
                <p>
                  После Октябрьской революции на Родине первого Совета царским названиям было не место — началось постепенное
                  переименование улиц. В 1920 на карте города уже появились улица Карла Маркса, Социалистическая,
                  Республиканская, Фридриха Энгельса, 10 Августа. Но ещё сохранились многие прежние названия.
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>

          <MapBoxContainer title={"1935"}>
            <Map bounds={[[56.923071, 40.825327], [57.070560, 41.112265]]} center={[56.983253, 40.993445]} zoom={14}>
              <RotatedImageOverlay
                  url={map1935}
                  topLeft={[57.058076, 40.921911]}
                  topRight={[57.057203, 41.048582]}
                  bottomLeft={[56.953865, 40.907772]}
                  opacity={0.8}
                  zIndex={1}
              />
              <CircleMarker center={[56.983569, 40.982358]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"bottom"} offset={[0, 10]}>ТЦ «Тополь»</Tooltip>
              </CircleMarker>
              <GeoJSON
                  data={ivanovoBounds}
                  style={{color: "var(--background-color)", weight: 1, fillOpacity: 0}}
              />
            </Map>
            <div className={"map-box-scrollable-content"}>
              <ArticleBlock>
                <p>
                  К 1935 северная часть и западная города сформирована почти в тех же границах, что и сегодня: все районы,
                  кроме Дальнего, на карте упомянуты.
                </p>
                <p>
                  На юге граница продвинулась ещё на 1,2 км от центра по Лежневской, до современной улицы Генерала Хлебникова.
                  На юго-востоке города появился меланжевый комбинат, <a href="https://ivmelang.ru/" target="_blank">основанный</a> в 1928.
                </p>
                <p>
                  От дореволюционных названий к этому времени почти ничего не осталось: уже к концу 1920-х появились фамилии
                  и подпольные клички местных революционеров, деятелей международного рабочего движения, рабочих-анархистов
                  из США… Прежние названия сохранили в основном названные по географической ориентации улицы: Лежневская,
                  Московская, Ивановская, Владимирская, Шуйская и подобные.
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>

          <MapBoxContainer title={"1970-1980-е"}>
            <Map bounds={[[56.888960307179, 40.784275363636], [57.076051045638, 41.12760331818]]} zoom={13}>
              <ImageOverlay
                  url={map1970}
                  bounds={[[56.888960307179, 40.784275363636], [57.076051045638, 41.127603318182]]}
                  opacity={0.8}
                  zIndex={1}
              />
              <CircleMarker center={[56.983569, 40.982358]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"bottom"} offset={[0, 10]}>ТЦ «Тополь»</Tooltip>
              </CircleMarker>
              <CircleMarker center={[56.958008, 40.985184]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"bottom"} offset={[0, 10]}>Проспект Текстильщиков</Tooltip>
              </CircleMarker>
              <CircleMarker center={[56.967834, 41.053263]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"top"} offset={[0, -10]}>ЗЧМ</Tooltip>
              </CircleMarker>
              <GeoJSON
                  data={ivanovoBounds}
                  style={{color: "var(--background-color)", weight: 3, fillOpacity: 0}}
              />
            </Map>
            <div className={"map-box-scrollable-content"}>
              <ArticleBlock>
                <p>
                  До современных границ города Иваново доросло к 1970-1980-м. На юго-востоке от меланжевого комбината
                  появилась Новая Сластиха (на карте это «Новостройка») рядом с ним — завод чесальных машин (ЗЧМ).
                </p>
                <p>
                  Южная граница города дошла до проспекта Текстильщиков, где она проходит и сегодня. По Лежневской это
                  4,2 км от центра — в три раза больше, чем в дореволюционные времена.
                </p>
                <p>
                  После развенчания культа личности Сталина по городу прошла ещё одна волна переименований: имя вождя
                  убрали из всех топонимов. Так проспект Сталина превратился в современный проспект Ленина.
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>

          <ArticleBlock>
            <p>
              Топонимика Иванова меняется до сих пор: в 2010-х улицу Большевиков назвали в честь промышленника
              и мецената Якова Гарелина, а проспект Фридриха Энгельса стал Шереметьевским — в честь графов Шереметевых,
              чью вотчину, располагавшуюся на юго-востоке города, национализировали ещё в 1918. В 2020-х городская
              администрация утвердила список из 120 улиц,
              где <a href="https://ivanovo.gosuslugi.ru/dlya-zhiteley/novosti-i-reportazhi/novosti_7626.html" target="_blank">установят</a> аншлаги
              с историческими наименованиями.
            </p>
          </ArticleBlock>
        </Chapter>

        <Chapter title={"Местечко на севере"}>
          <MapBoxContainer>
            <Map zoom={15} center={[57.019189, 40.995172]} bounds={[[56.923071, 40.825327], [57.070560, 41.112265]]}>
              <CircleMarker center={[57.014782, 41.001711]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>Улица Беловой</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.015795, 41.001625]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>5-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.018326, 41.000972]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>7-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.019704, 41.000302]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>8-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.021561, 41.000886]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>10-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.022433, 41.001247]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>11-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.023314, 41.001694]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>Улица Разумовой</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.019770, 40.987719]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"top"} offset={[0, -10]}>4-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.019554, 40.987032]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>3-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.019132, 40.986052]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"left"} offset={[-10, 0]}>2-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.018439, 40.986190]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"bottom"} offset={[0, -10]}>1-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.022873, 40.993442]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>9-я</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.017528, 40.979836]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"bottom"} offset={[0, 10]}>Вокзал</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.020013, 40.992634]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"top"} offset={[0, -10]}>Улица Носова</Tooltip>
              </CircleMarker>
            </Map>
            <div className={"map-box-scrollable-content"}>
              <ArticleBlock>
                <p>
                  Папины родители жили во Фряньково. Это южная часть современного Октябрьского района, северная часть города
                  в целом. Местечко с историей.
                </p>
                <p>
                  В 1880-х эта пустошь принадлежала фабриканту Якову Гарелину — тому, в честь которого переименовали улицу
                  Большевиков; улица эта, правда, чуть западнее и в другом районе. На рубеже веков во Фряньково появился
                  рабочий посёлок, окончательно сформировавшийся к 1920.
                  Хоть местечко и находилось в черте города, оно скорее похоже на деревню: до сих пор в нём сохранились
                  одно-двух этажные дома с резными ставнями.
                </p>

                <img src={"https://ic.pics.livejournal.com/kamajuki/16329999/1767579/1767579_original.jpg"} style={{ width: "100%"}}
                     />
                <p className={"source"}><a href={"https://kamajuki.livejournal.com/149376.html"} target={"_blank"}>Автор: kamajuki</a></p>

                <img src={"https://ic.pics.livejournal.com/kamajuki/16329999/1768432/1768432_original.jpg"} style={{ width: "100%"}} />
                <p className={"source"}><a href={"https://kamajuki.livejournal.com/149376.html"} target={"_blank"}>Автор: kamajuki</a></p>

                <p>
                  Папа рассказывал, что в доме его родителей долго не было центрального водопровода: за водой ходили
                  на колонку, а мыться — в баню.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  Тот, кто придумывал названия для местных улиц, явно умел считать. Фряньково находится за городским вокзалом
                  — почти все улицы и переулки тут Завокзальные, от 1-ой до 11-ой. Сначала улиц было двенадцать, но 12-ю
                  в 1967 <a href="https://ivgoradm.ru/spravochnik/streets?T=1&A=" target="_blank">переименовали</a> в честь Разумовой — местной
                  большевички-подпольщицы и депутатки Первого Совета. Ещё из череды точно посчитанных Завокзальных выделяется
                  названная в честь революционерки Ольги Беловой.
                  В <a href="https://ivarh.ru/vse-novosti-i-publikacii/olga-belova-revolyucionerka-i-mat-2136" target="_blank">архивных источниках</a> нет
                  данных о том, что она проживала во Фрянькове, но жизнь и революционная карьера Беловой с Ивановым связаны очень тесно.
                </p>
                <p>
                  Наконец, самая широкая и прямая улица во Фрянькове названа в честь Носова. И это не тот Носов, который
                  написал «Незнайку», а Носов-революционер. Он начал путь в Нижнем Новгороде, продолжил в других губерниях
                  и в Москве, а в Иваново приехал уже состоявшимся партийным деятелем.
                  В 1932–1937 <a href="https://bse.slovaronline.com/23824-NOSOV" target="_blank">был</a> секретарём местного
                  обкома, а в 1937 <a href="https://ru.openlist.wiki/%D0%9D%D0%BE%D1%81%D0%BE%D0%B2_%D0%98%D0%B2%D0%B0%D0%BD_%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D0%B8%D1%87_(1888)" target="_blank">попал</a> в
                  сталинский расстрельный список: «якобы являлся участником антисоветской и диверсионно-вредительской организации правых…».
                  В 1955-1956 его реабилитировали посмертно.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>Вот такое Фряньково — точно посчитанное, революционерами отмеченное.</p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>
        </Chapter>

        <Chapter title={"Следующая станция — Иваново-Сортировочная"}>
          <MapBoxContainer>
            <Map center={[57.021938, 41.020806]} zoom={15} bounds={[[56.923071, 40.825327], [57.070560, 41.112265]]}>
              <CircleMarker center={[57.016516, 41.022018]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>Улица Чайковского</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.015299, 41.019709]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>2-я улица Чайковского</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.014168, 41.023134]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>3-я улица Чайковского</Tooltip>
              </CircleMarker>

              <CircleMarker center={[57.019889, 41.019525]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>Улица Собинова</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.023660, 41.022874]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>Улица Стефенсона</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.028841, 41.026953]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>1-й переулок Станиславского</Tooltip>
              </CircleMarker>
              <CircleMarker center={[57.027620, 41.027713]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>2-й переулок Станиславского</Tooltip>
              </CircleMarker>

              <CircleMarker center={[57.021938, 41.020806]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>Улица Афанасьева</Tooltip>
              </CircleMarker>

              <CircleMarker center={[57.016712, 41.010796]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>Улица Свободы</Tooltip>
              </CircleMarker>


            </Map>
            <div className={"map-box-scrollable-content"}>
              <ArticleBlock>
                <p>
                  Мамины родители первое время жили в соседнем районе, который называется Сортировка. Во второй половине
                  1930-х на северо-востоке города построили железнодорожную станцию Иваново-Сортировочная, вокруг которой
                  к 1940-м район и образовался. Современный его вид удручает: некоторые здания заброшены и разграблены,
                  жилые дома старые и давно не ремонтируются, инфраструктуры мало, как и асфальта.
                </p>
                <img src={"DSC09458.jpg"} style={{ width: '100%' }} />
                <p className={"source"}><a href={"https://yorik-iv.livejournal.com/152256.html"} target={"_blank"}>Автор: yorik-iv</a></p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  Названия сортировочных улиц тщательно следуют правилам Иванова. Но среди революционной истории можно найти
                  отпечатки культуры и техники. Так, на юге района есть целых 3 улицы одного композитора: Чайковского (без номера),
                  2-я улица Чайковского и 3-я улица Чайковского. В северной части среди названных в честь депутатов
                  Первого городского Совета рабочих депутатов и тщательно пронумерованных Депутатских улиц затесались
                  улица Собинова (оперный певец) и Стефенсона (конструктор паровозов). И тут же 2 переулка, названных
                  в честь режиссёра Станиславского вскоре после его смерти. Они тоже пронумерованы.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  Но то обычные улицы в глубине района. Магистралями проходят две: Свободы и Афанасьева. Интриги в том,
                  кто такой Афанасьев, нет: это большевик-подпольщик. Примечателен он тем, что в 1905 был одним из лидеров
                  летней стачки рабочих и тогда же <a href="https://rus-bse.slovaronline.com/28838-%D0%98%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2%D0%BE-%D0%92%D0%BE%D0%B7%D0%BD%D0%B5%D1%81%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B5%20%D1%81%D1%82%D0%B0%D1%87%D0%BA%D0%B8" target="_blank">убит</a> черносотенцами.
                  Улица Свободы <a href={"https://ivgoradm.ru/spravochnik/streets?T=1&A="} target={"_blank"}>названа</a> в
                  честь «свободы, завоёванной советскими народами в 1917».
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>
        </Chapter>

        <Chapter>
          <MapBoxContainer>
            <Map zoom={16} center={[57.018354, 41.004422]} bounds={[[56.923071, 40.825327], [57.070560, 41.112265]]}>
              <CircleMarker center={[57.016493, 41.003578]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"bottom"} offset={[0, 10]}>Мост Стачек</Tooltip>
              </CircleMarker>

              <CircleMarker center={[57.019414, 41.004325]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"left"} offset={[-10, 0]}>Вечный огонь</Tooltip>
              </CircleMarker>

              <CircleMarker center={[57.018691, 41.004432]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"right"} offset={[10, 0]}>Стела с пилонами</Tooltip>
              </CircleMarker>


            </Map>
            <div className={"map-box-scrollable-content"}>
              <ArticleBlock>
                <p>
                  Фряньково и Сортировка связаны через улицу Носова, которая переходит в улицу Свободы на мосту Стачек.
                  Мост <a href={"https://ivgoradm.ru/spravochnik/streets?T=11"} target={"_blank"}>построили</a> в 1963.
                  Как и всё в Иванове, мост назван не случайно: здесь, на берегу протекающей между районами Талки,
                  3 июня 1905 царские войска <a href={"https://rus-bse.slovaronline.com/28838-%D0%98%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2%D0%BE-%D0%92%D0%BE%D0%B7%D0%BD%D0%B5%D1%81%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B5%20%D1%81%D1%82%D0%B0%D1%87%D0%BA%D0%B8"} target={"_blank"}>расстреляли</a> бастующих рабочих.
                  Произошло это во время той самой стачки, в ходе которой появился первый в России общегородской
                  Совет рабочих депутатов, так плотно вписанный в топонимику Сортировки пронумерованными
                  Депутатскими улицами и улицами, названными в честь первых депутатов.
                </p>
                <img src={"https://pastvu.com/_p/d/l/c/3/lc36vkynepm60939sq.jpg"} style={{width: "100%"}} />
                <p className={"source"}>Автор: <a href={"https://pastvu.com/p/1386423"} target={"_blank"}>Cheslav</a>. Митинг на месте избрания Первого совета России, 1930</p>
                <p>
                  В 1957 — к сорокалетию революции — на месте стачки <a href={"https://kprf.ru/party-live/regnews/223591.html"} target={"_blank"}>установили</a> обелиск,
                  а в 1970-1980-х его заменили мемориалом: <a href={"https://kprf.ru/party-live/regnews/223591.html"} target={"_blank"}>по задумке архитекторов</a>, аллея с бюстами революционеров «оканчивалась
                  стелой с пилонами, перед которой горел вечный огонь».
                  Так в одном месте, названном «Красной Талкой», скрестили память о революциях начала века и победе
                  в Великой Отечественной войне.
                </p>
                <img src={"https://pastvu.com/_p/d/y/7/r/y7rux5e1orczxyrtgk.jpg"} style={{width: "100%"}} />
                <p className={"source"}>Автор: <a href={"https://pastvu.com/p/1386423"} target={"_blank"}>Cheslav</a>. Фото 1979 года</p>
                <p>
                  В 2024 мемориал <a href={"https://ivanovoobl.ru/?type=news&id=74067"} target={"_blank"}>реконструировали</a>:
                  провели освещение, отреставрировали памятники и облагородили аллею.
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>
        </Chapter>

        <Chapter title={"(Новый) район у завода"}>
          <MapBoxContainer>
            <Map center={[56.974999, 41.044884]} zoom={15} bounds={[[56.923071, 40.825327], [57.070560, 41.112265]]}>
              <CircleMarker center={[56.967834, 41.053263]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                color: "var(--accent-color)",
                weight: 2,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"top"} offset={[0, -10]}>ЗЧМ</Tooltip>
              </CircleMarker>

              <CircleMarker center={[56.967127, 41.047965]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"top"} offset={[0, -10]}>Улица Павла Большевикова</Tooltip>
              </CircleMarker>

              <CircleMarker center={[56.978868, 41.068442]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"top"} offset={[0, -10]}>Здесь был санаторий</Tooltip>
              </CircleMarker>
              <CircleMarker center={[56.976653, 41.087346]} radius={6} pathOptions={{
                fillColor: "var(--background-color)",
                weight: 0,
                fillOpacity: 1.0
              }}>
                <Tooltip permanent={true} direction={"top"} offset={[0, -10]}>Здесь был пионерский лагерь</Tooltip>
              </CircleMarker>
            </Map>
            <div className={"map-box-scrollable-content"}>
              <ArticleBlock>
                <p>
                  В начале 1970-х мамины родители переехали в другой район — Новую Сластиху. Старой Сластихи на картах уже
                  давно не было, да и в архивах она упоминается лишь в 1899 году, — эпитет в названии района не прижился:
                  по словам родителей, все называли его просто Сластихой. Большая часть района — частный сектор, улицы
                  в котором образованы ещё в 1940-х. В 1960-1970-х на востоке достроили несколько кварталов многоквартирных домов —
                  в один из них мамины родители и переехали. Бабушка как раз работала на заводе рядом.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  Завод чесальных машин (ЗЧМ) <a href={"https://тексинж.рф/"} target={"_blank"}>построили</a> в 1958, и
                  в советское время он был значимым работодателем, а от его
                  котельной <a href={"https://cursiv.ru/articles/2007/04/17/o-tom-kak-biznesmen-zlatkin-ser-ivchesmash/"} target={"_blank"}>отапливался</a> целый район.
                  После перестройки завод оказался в кризисе, а когда пришло время приватизации, выяснилось, что он никому
                  не нужен: у местных текстильных предприятий не было денег, чтобы его выкупить.
                  В 2004 предприятие <a href={"https://cursiv.ru/articles/2007/04/17/o-tom-kak-biznesmen-zlatkin-ser-ivchesmash/"} target={"_blank"}>обанкротилось</a>.
                  Промышленный кластер на его месте существует до сих пор: «ТексИнж» <a href={"https://тексинж.рф/"} target={"_blank"}>называет</a> себя преемником ЗЧМ,
                  тогда как под брендом «БМ ЗЧМ» работает <a href={"https://ivsintepon37.ru/"} target={"_blank"}>«лидер по производству нетканых материалов в Ивановской области»</a>.
                  Кроме того, для желающих задержаться в промышленном кластере есть <a href={"http://гостиница-ариэль.рф/"} target={"_blank"}>гостиница «Ариэль»</a>,
                  где в номере обеспечат всем необходимым (даже платяной шкаф есть!) и, если нужно, закажут такси.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  И «ТексИнж», и БМ ЗЧМ, и «Ариэль» находятся по адресу: город Иваново, улица Павла Большевикова, дом 27, —
                  отличаются только номерами строений. Улица Павла Большевикова — одна из немногих в Сластихе с названием
                  без порядкового номера: с северо-запада на юго-восток тут проходят Лагерные, с юго-запада на северо-восток —
                  Санаторные. Лагерные улицы названы «по расположенным невдалеке пионерским лагерям» — тем, что были за рекой
                  Харинка, в зелёной зоне около современного Загородного шоссе. Санаторные улицы названы «по находившемуся
                  поблизости детскому туберкулёзному санаторию», видимо, располагавшемуся в зелёной зоне около реки.
                  Сегодня это парк Харинка, а санатория там уже нет.
                </p>
                <p>
                  Имя Павла Большевикова на карте района <a href={"https://ivgoradm.ru/spravochnik/streets?T=1&A="} target={"_blank"}>появилось</a> в 1976,
                  после его смерти. Большевиков — член коммунистической партии и почётный житель города, а главное — «организатор
                  комсомола в Иваново-Вознесенске». Вероятно, поэтому все 3 Лагерные улицы в Сластихе пересекаются с улицей Большевикова.
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>
        </Chapter>

        <Chapter title={"И это не всё"}>
          <ArticleBlock>
            <p>
              Это лишь малая часть Иванова: Сортировка и Сластиха — только часть Советского района, а Фряньково — один
              из множества в Октябрьском. В городе есть ещё Ленинский и Фрунзенский районы, никак тут не освещённые,
              а в них свои микрорайоны и улицы.
            </p>
            <img src={"map.png"} style={{width:'100%'}} />
          </ArticleBlock>
          <ArticleBlock>
            <p>
              В Иванове много улиц со значимыми или забавными названиями и немало смыслов в том, как эти улицы пересекаются.
              Например, в Соснево посчитали не только улицы, но и проезды, а в Ленинском и Фрунзенском районе есть улицы
              Станкостроителей, Домостроителей и проспект (просто) Строителей. Безусловно, не каждая улица в городе названа
              в честь событий или героев революций, но названных таким образом достаточно, чтобы проследить историю города
              конца 19-го и большей части 20-го веков.
            </p>
            <p>
              История Иванова гораздо шире революций: всего за несколько десятилетий в начале прошлого века
              город прошёл путь от ненумерованных домов до упорядоченно-революционной советизации. Сегодня в Ивановской
              области действуют общественные инициативы по возвращению улицам исторических названий. До официальных
              переименований доходит редко, чаще рядом с адресными ставят информационные указатели.
              Так, минимум с 2011 на панорамах «Яндекса» в центре Иванова зафиксированы адресные таблички с актуальными и историческими названиями улиц.
              В 2025 похожие <a href={"https://www.ivanovonews.ru/news/1369345/"} target={"_blank"}>появились</a> в Кинешме.
            </p>
          </ArticleBlock>
        </Chapter>
      </main>
    </>
  )
}

export default App
