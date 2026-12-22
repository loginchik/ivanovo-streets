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
            <p className={"source"}>Автор: <a href={"https://pastvu.com/p/2364341"} target={"_blank"}>Костенко Георгий</a>. Кинотеатр &laquo;Современник&raquo;, 1980</p>
          </section>
          <section>
            <p>
              За&nbsp;более чем вековую историю Иваново пережило многое, и&nbsp;эта долгая история отпечатана прямо на&nbsp;его улицах.
              Кроме архитектуры разных периодов и&nbsp;стилей, внимание нужно обратить на&nbsp;сами названия, многие из&nbsp;которых
              за&nbsp;последние 150 лет изменились дважды. Охватить всё Иваново в&nbsp;одном проекте нереально: проще пересказать
              историю начала 20-го века.
            </p>
            <p style={{ marginTop: "calc(var(--gap-base)*2)", fontSize: "1.5rem"}}>
              Я&nbsp;изучила 3&nbsp;ивановских микрорайона, о&nbsp;которых мне рассказывали родители, и&nbsp;на&nbsp;их&nbsp;примере покажу,
              как в&nbsp;Иванове умеют считать и&nbsp;сохраняют память о&nbsp;двух революциях прошлого века.
            </p>
          </section>
        </header>
      </Chapter>
      <main>
        <Chapter>
          <ArticleBlock>
            <p>
              Многие воспитанные на&nbsp;восточнославянском фольклоре дети боятся бабайку&nbsp;&mdash; страшного монстра, который
              приходит по&nbsp;ночам к&nbsp;непослушным ребятам. В&nbsp;таком образе бабайка появляется даже в&nbsp;современных мультфильмах,
              например в&nbsp;<a href={"https://www.ivi.ru/watch/sinij-traktor/488552"} target={"_blank"}>&laquo;Синем тракторе&raquo;</a>.
              Ивановские&nbsp;же ребята бабаек не&nbsp;боятся&nbsp;&mdash; они с&nbsp;ними играют:
              на&nbsp;<a href={"https://rk37.ru/articles/2019/12/19/a_ya_ivanovca_uznayu_po_babayke_"} target={"_blank"}>ивановском диалекте</a> &laquo;бабайка&raquo;
              &mdash;&nbsp;это небольшая ёмкость, формочка для песка.
            </p>
            <p>
              Я&nbsp;родилась и&nbsp;выросла в&nbsp;Московской области, но&nbsp;о&nbsp;бабайках знала и&nbsp;никогда их&nbsp;не&nbsp;боялась: мои родители
              из&nbsp;Иванова&nbsp;и, переехав в&nbsp;Подмосковье за&nbsp;несколько лет до&nbsp;моего рождения, привезли бабайки с&nbsp;собой и&nbsp;передали мне.
            </p>
          </ArticleBlock>
          <ArticleBlock>
            <p>
              Иваново&nbsp;&mdash; город с&nbsp;историей. Как его только ни&nbsp;называют: &laquo;город невест&raquo;, &laquo;ситцевая столица&raquo;,
              &laquo;русский Манчестер&raquo;, &laquo;родина первого Совета&raquo;... Для меня оно всегда было немного особенным:
              во-первых, там не&nbsp;боялись бабаек, во-вторых, там жили бабушки и&nbsp;дедушки, в-третьих,
              меня всегда озадачивало название местных улиц, в-четвёртых, я&nbsp;никак не&nbsp;могла там сориентироваться.
            </p>
            <p>
              Меня поражало, что на&nbsp;соседней улице с&nbsp;многоэтажным домом мог быть покосившийся одноэтажный с&nbsp;резными
              ставнями, следом&nbsp;&mdash; новенький двухэтажный таунхаус, а&nbsp;за&nbsp;поворотом опять возникал многоквартирный дом.
              Изучая город уже во&nbsp;взрослом возрасте, я&nbsp;поняла, почему не&nbsp;научилась ориентироваться в&nbsp;нём: в&nbsp;Иванове
              нет явного центра. Административный квартал находится в&nbsp;гуще разномастных строений, а&nbsp;город в&nbsp;целом &mdash;
              лоскутное одеяло архитектурных стилей и&nbsp;эпох, частных и&nbsp;многоквартирных домов.
            </p>
            <p>
              Неудивительно, что я&nbsp;блуждала в&nbsp;городе. Папа, например, ориентировался в&nbsp;городе по&nbsp;кинотеатрам,
              а&nbsp;мама&nbsp;&mdash; по&nbsp;институтам. Вот карта города за&nbsp;её&nbsp;авторством:
            </p>
            <img src={"mmap.png"} style={{width: '100%'}} />
          </ArticleBlock>
        </Chapter>

        <Chapter title={"Предыстория"}>
          <ArticleBlock>
            <p>
              Во&nbsp;время Великой Отечественной войны Иваново было в&nbsp;тылу: его не&nbsp;бомбили, в&nbsp;нём не&nbsp;было боёв, в&nbsp;город
              эвакуировали производства из&nbsp;западной части страны. В&nbsp;послевоенный период его не&nbsp;стоили заново,
              а&nbsp;расширяли: город поглощал соседние сельские поселения, засасывая в&nbsp;себя когда-то окраинный частный сектор.
              Так и&nbsp;образовалось всегда поражавшее меня соседство хрущёвок и&nbsp;одноэтажных домов с&nbsp;резными ставнями.
            </p>
          </ArticleBlock>
          <ArticleBlock>
            <p>
              Современное Иваново&nbsp;&mdash; своеобразный отпечаток революций начала 20-го века: многие крупные улицы названы
              в&nbsp;честь событий 1905&ndash;1918 или революционеров, отличившихся большевиков и&nbsp;просто героев. Но&nbsp;так было не&nbsp;всегда.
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
                  На&nbsp;карте рубежа 19&nbsp;и&nbsp;20&nbsp;веков южная граница проходила по&nbsp;кварталу, где сейчас стоит ТЦ&nbsp;&laquo;Тополь&raquo;, &mdash;
                  в&nbsp;1,4&nbsp;км от&nbsp;начала Лежневской улицы. Это магистраль, сохранившая название с&nbsp;дореволюционных времён.
                </p>
                <p>
                  Южнее &laquo;Тополя&raquo; вытные мещанские земли&nbsp;&mdash; участки общественной городской земли, которые делились на&nbsp;между
                  членами городского мещанского сообщества. Хоть это и&nbsp;часть городских земель, участки использовали
                  для сельского хозяйства и&nbsp;огородничества.
                </p>
                <p>
                  В&nbsp;Иваново-Вознесенске первой половины 19-го века улицы <a href="https://ivgazeta.ru/article/2024/12/01/imya_na_karte" target="_blank">назывались</a> по
                  фамилиям домовладельцев, чьими домами они начинались или отличались, а&nbsp;дома не&nbsp;имели номеров:
                  жители ориентировались по&nbsp;фамилиям домовладельцев. Во&nbsp;второй половине века некоторые улицы
                  переименовали в&nbsp;честь представителей дома Романовых или по&nbsp;церковно-религиозным ориентирам.
                  Так появились Часовенная, Екатерининская, Михайловская и&nbsp;другие.
                  Не&nbsp;все названия приживались среди горожан, и&nbsp;некоторые улицы на&nbsp;карте подписаны альтернативными названиями.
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
                  После Октябрьской революции на&nbsp;Родине первого Совета царским названиям было не&nbsp;место&nbsp;&mdash; началось постепенное
                  переименование улиц. В&nbsp;1920&nbsp;на карте города уже появились улица Карла Маркса, Социалистическая,
                  Республиканская, Фридриха Энгельса, 10&nbsp;Августа. Но&nbsp;ещё сохранились многие прежние названия.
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
                  К&nbsp;1935 северная часть и&nbsp;западная города сформирована почти в&nbsp;тех&nbsp;же границах, что и&nbsp;сегодня: все районы,
                  кроме Дальнего, на&nbsp;карте упомянуты.
                </p>
                <p>
                  На&nbsp;юге граница продвинулась ещё на&nbsp;1,2&nbsp;км от&nbsp;центра по&nbsp;Лежневской, до&nbsp;современной улицы Генерала Хлебникова.
                  На&nbsp;юго-востоке города появился меланжевый комбинат, <a href="https://ivmelang.ru/" target="_blank">основанный</a> в&nbsp;1928.
                </p>
                <p>
                  От&nbsp;дореволюционных названий к&nbsp;этому времени почти ничего не&nbsp;осталось: уже к&nbsp;концу 1920-х появились фамилии
                  и&nbsp;подпольные клички местных революционеров, деятелей международного рабочего движения, рабочих-анархистов
                  из&nbsp;США... Прежние названия сохранили в&nbsp;основном названные по&nbsp;географической ориентации улицы: Лежневская,
                  Московская, Ивановская, Владимирская, Шуйская и&nbsp;подобные.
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
                  До&nbsp;современных границ города Иваново доросло к&nbsp;1970-1980-м. На&nbsp;юго-востоке от&nbsp;меланжевого комбината
                  появилась Новая Сластиха (на&nbsp;карте это &laquo;Новостройка&raquo;) рядом с&nbsp;ним&nbsp;&mdash; завод чесальных машин (ЗЧМ).
                </p>
                <p>
                  Южная граница города дошла до&nbsp;проспекта Текстильщиков, где она проходит и&nbsp;сегодня. По&nbsp;Лежневской это
                  4,2&nbsp;км от&nbsp;центра&nbsp;&mdash; в&nbsp;три раза больше, чем в&nbsp;дореволюционные времена.
                </p>
                <p>
                  После развенчания культа личности Сталина по&nbsp;городу прошла ещё одна волна переименований: имя вождя
                  убрали из&nbsp;всех топонимов. Так проспект Сталина превратился в&nbsp;современный проспект Ленина.
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>

          <ArticleBlock>
            <p>
              Топонимика Иванова меняется до&nbsp;сих пор: в&nbsp;2010-х улицу Большевиков назвали в&nbsp;честь промышленника
              и&nbsp;мецената Якова Гарелина, а&nbsp;проспект Фридриха Энгельса стал Шереметьевским&nbsp;&mdash; в&nbsp;честь графов Шереметевых,
              чью вотчину, располагавшуюся на&nbsp;юго-востоке города, национализировали ещё в&nbsp;1918. В&nbsp;2020-х городская
              администрация утвердила список из&nbsp;120&nbsp;улиц,
              где <a href="https://ivanovo.gosuslugi.ru/dlya-zhiteley/novosti-i-reportazhi/novosti_7626.html" target="_blank">установят</a> аншлаги
              с&nbsp;историческими наименованиями.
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
                  Папины родители жили во&nbsp;Фряньково. Это южная часть современного Октябрьского района, северная часть города
                  в&nbsp;целом. Местечко с&nbsp;историей.
                </p>
                <p>
                  В&nbsp;1880-х эта пустошь принадлежала фабриканту Якову Гарелину&nbsp;&mdash; тому, в&nbsp;честь которого переименовали улицу
                  Большевиков; улица эта, правда, чуть западнее и&nbsp;в&nbsp;другом районе. На&nbsp;рубеже веков во&nbsp;Фряньково появился
                  рабочий посёлок, окончательно сформировавшийся к&nbsp;1920.
                  Хоть местечко и&nbsp;находилось в&nbsp;черте города, оно скорее похоже на&nbsp;деревню: до&nbsp;сих пор в&nbsp;нём сохранились
                  одно-двух этажные дома с&nbsp;резными ставнями.
                </p>

                <img src={"https://ic.pics.livejournal.com/kamajuki/16329999/1767579/1767579_original.jpg"} style={{ width: "100%"}}
                     />
                <p className={"source"}><a href={"https://kamajuki.livejournal.com/149376.html"} target={"_blank"}>Автор: kamajuki</a></p>

                <img src={"https://ic.pics.livejournal.com/kamajuki/16329999/1768432/1768432_original.jpg"} style={{ width: "100%"}} />
                <p className={"source"}><a href={"https://kamajuki.livejournal.com/149376.html"} target={"_blank"}>Автор: kamajuki</a></p>

                <p>
                  Папа рассказывал, что в&nbsp;доме его родителей долго не&nbsp;было центрального водопровода: за&nbsp;водой ходили
                  на&nbsp;колонку, а&nbsp;мыться&nbsp;&mdash; в&nbsp;баню.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  Тот, кто придумывал названия для местных улиц, явно умел считать. Фряньково находится за&nbsp;городским вокзалом
                  &mdash;&nbsp;почти все улицы и&nbsp;переулки тут Завокзальные, от&nbsp;1-ой до&nbsp;11-ой. Сначала улиц было двенадцать, но&nbsp;12-ю
                  в&nbsp;1967 <a href="https://ivgoradm.ru/spravochnik/streets?T=1&A=" target="_blank">переименовали</a> в&nbsp;честь Разумовой&nbsp;&mdash; местной
                  большевички-подпольщицы и&nbsp;депутатки Первого Совета. Ещё из&nbsp;череды точно посчитанных Завокзальных выделяется
                  названная в&nbsp;честь революционерки Ольги Беловой.
                  В&nbsp;<a href="https://ivarh.ru/vse-novosti-i-publikacii/olga-belova-revolyucionerka-i-mat-2136" target="_blank">архивных источниках</a> нет
                  данных о&nbsp;том, что она проживала во&nbsp;Фрянькове, но&nbsp;жизнь и&nbsp;революционная карьера Беловой с&nbsp;Ивановым связаны очень тесно.
                </p>
                <p>
                  Наконец, самая широкая и&nbsp;прямая улица во&nbsp;Фрянькове названа в&nbsp;честь Носова. И&nbsp;это не&nbsp;тот Носов, который
                  написал &laquo;Незнайку&raquo;, а&nbsp;Носов-революционер. Он&nbsp;начал путь в&nbsp;Нижнем Новгороде, продолжил в&nbsp;других губерниях
                  и&nbsp;в&nbsp;Москве, а&nbsp;в&nbsp;Иваново приехал уже состоявшимся партийным деятелем.
                  В&nbsp;1932&ndash;1937 <a href="https://bse.slovaronline.com/23824-NOSOV" target="_blank">был</a> секретарём местного
                  обкома, а&nbsp;в&nbsp;1937 <a href="https://ru.openlist.wiki/%D0%9D%D0%BE%D1%81%D0%BE%D0%B2_%D0%98%D0%B2%D0%B0%D0%BD_%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D0%B8%D1%87_(1888)" target="_blank">попал</a> в
                  сталинский расстрельный список: &laquo;якобы являлся участником антисоветской и&nbsp;диверсионно-вредительской организации правых...&raquo;.
                  В&nbsp;1955-1956 его реабилитировали посмертно.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>Вот такое Фряньково&nbsp;&mdash; точно посчитанное, революционерами отмеченное.</p>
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
                  Мамины родители первое время жили в&nbsp;соседнем районе, который называется Сортировка. Во&nbsp;второй половине
                  1930-х на&nbsp;северо-востоке города построили железнодорожную станцию Иваново-Сортировочная, вокруг которой
                  к&nbsp;1940-м район и&nbsp;образовался. Современный его вид удручает: некоторые здания заброшены и&nbsp;разграблены,
                  жилые дома старые и&nbsp;давно не&nbsp;ремонтируются, инфраструктуры мало, как и&nbsp;асфальта.
                </p>
                <img src={"DSC09458.jpg"} style={{ width: '100%' }} />
                <p className={"source"}><a href={"https://yorik-iv.livejournal.com/152256.html"} target={"_blank"}>Автор: yorik-iv</a></p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  Названия сортировочных улиц тщательно следуют правилам Иванова. Но&nbsp;среди революционной истории можно найти
                  отпечатки культуры и&nbsp;техники. Так, на&nbsp;юге района есть целых 3&nbsp;улицы одного композитора: Чайковского (без номера),
                  2-я улица Чайковского и&nbsp;3-я улица Чайковского. В&nbsp;северной части среди названных в&nbsp;честь депутатов
                  Первого городского Совета рабочих депутатов и&nbsp;тщательно пронумерованных Депутатских улиц затесались
                  улица Собинова (оперный певец) и&nbsp;Стефенсона (конструктор паровозов). И&nbsp;тут&nbsp;же 2&nbsp;переулка, названных
                  в&nbsp;честь режиссёра Станиславского вскоре после его смерти. Они тоже пронумерованы.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  Но&nbsp;то&nbsp;обычные улицы в&nbsp;глубине района. Магистралями проходят две: Свободы и&nbsp;Афанасьева. Интриги в&nbsp;том,
                  кто такой Афанасьев, нет: это большевик-подпольщик. Примечателен он&nbsp;тем, что в&nbsp;1905 был одним из&nbsp;лидеров
                  летней стачки рабочих и&nbsp;тогда&nbsp;же <a href="https://rus-bse.slovaronline.com/28838-%D0%98%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2%D0%BE-%D0%92%D0%BE%D0%B7%D0%BD%D0%B5%D1%81%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B5%20%D1%81%D1%82%D0%B0%D1%87%D0%BA%D0%B8" target="_blank">убит</a> черносотенцами.
                  Улица Свободы <a href={"https://ivgoradm.ru/spravochnik/streets?T=1&A="} target={"_blank"}>названа</a> в
                  честь &laquo;свободы, завоёванной советскими народами в&nbsp;1917&raquo;.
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
                  Фряньково и&nbsp;Сортировка связаны через улицу Носова, которая переходит в&nbsp;улицу Свободы на&nbsp;мосту Стачек.
                  Мост <a href={"https://ivgoradm.ru/spravochnik/streets?T=11"} target={"_blank"}>построили</a> в&nbsp;1963.
                  Как и&nbsp;всё в&nbsp;Иванове, мост назван не&nbsp;случайно: здесь, на&nbsp;берегу протекающей между районами Талки,
                  3&nbsp;июня 1905 царские войска <a href={"https://rus-bse.slovaronline.com/28838-%D0%98%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2%D0%BE-%D0%92%D0%BE%D0%B7%D0%BD%D0%B5%D1%81%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B5%20%D1%81%D1%82%D0%B0%D1%87%D0%BA%D0%B8"} target={"_blank"}>расстреляли</a> бастующих рабочих.
                  Произошло это во&nbsp;время той самой стачки, в&nbsp;ходе которой появился первый в&nbsp;России общегородской
                  Совет рабочих депутатов, так плотно вписанный в&nbsp;топонимику Сортировки пронумерованными
                  Депутатскими улицами и&nbsp;улицами, названными в&nbsp;честь первых депутатов.
                </p>
                <img src={"https://pastvu.com/_p/d/l/c/3/lc36vkynepm60939sq.jpg"} style={{width: "100%"}} />
                <p className={"source"}>Автор: <a href={"https://pastvu.com/p/1386423"} target={"_blank"}>Cheslav</a>. Митинг на месте избрания Первого совета России, 1930</p>
                <p>
                  В&nbsp;1957&nbsp;&mdash; к&nbsp;сорокалетию революции&nbsp;&mdash; на&nbsp;месте стачки <a href={"https://kprf.ru/party-live/regnews/223591.html"} target={"_blank"}>установили</a> обелиск,
                  а&nbsp;в&nbsp;1970-1980-х его заменили мемориалом: <a href={"https://kprf.ru/party-live/regnews/223591.html"} target={"_blank"}>по&nbsp;задумке архитекторов</a>, аллея с&nbsp;бюстами революционеров &laquo;оканчивалась
                  стелой с&nbsp;пилонами, перед которой горел вечный огонь&raquo;.
                  Так в&nbsp;одном месте, названном &laquo;Красной Талкой&raquo;, скрестили память о&nbsp;революциях начала века и&nbsp;победе
                  в&nbsp;Великой Отечественной войне.
                </p>
                <img src={"https://pastvu.com/_p/d/y/7/r/y7rux5e1orczxyrtgk.jpg"} style={{width: "100%"}} />
                <p className={"source"}>Автор: <a href={"https://pastvu.com/p/1386423"} target={"_blank"}>Cheslav</a>. Фото 1979 года</p>
                <p>
                  В&nbsp;2024 мемориал <a href={"https://ivanovoobl.ru/?type=news&id=74067"} target={"_blank"}>реконструировали</a>:
                  провели освещение, отреставрировали памятники и&nbsp;облагородили аллею.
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
                  В&nbsp;начале 1970-х мамины родители переехали в&nbsp;другой район&nbsp;&mdash; Новую Сластиху. Старой Сластихи на&nbsp;картах уже
                  давно не&nbsp;было, да&nbsp;и&nbsp;в&nbsp;архивах она упоминается лишь в&nbsp;1899&nbsp;году,&nbsp;&mdash; эпитет в&nbsp;названии района не&nbsp;прижился:
                  по&nbsp;словам родителей, все называли его просто Сластихой. Большая часть района&nbsp;&mdash; частный сектор, улицы
                  в&nbsp;котором образованы ещё в&nbsp;1940-х. В&nbsp;1960-1970-х на&nbsp;востоке достроили несколько кварталов многоквартирных домов &mdash;
                  в&nbsp;один из&nbsp;них мамины родители и&nbsp;переехали. Бабушка как раз работала на&nbsp;заводе рядом.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  Завод чесальных машин (ЗЧМ) <a href={"https://тексинж.рф/"} target={"_blank"}>построили</a> в&nbsp;1958, и
                  в&nbsp;советское время он&nbsp;был значимым работодателем, а&nbsp;от&nbsp;его
                  котельной <a href={"https://cursiv.ru/articles/2007/04/17/o-tom-kak-biznesmen-zlatkin-ser-ivchesmash/"} target={"_blank"}>отапливался</a> целый район.
                  После перестройки завод оказался в&nbsp;кризисе, а&nbsp;когда пришло время приватизации, выяснилось, что он&nbsp;никому
                  не&nbsp;нужен: у&nbsp;местных текстильных предприятий не&nbsp;было денег, чтобы его выкупить.
                  В&nbsp;2004 предприятие <a href={"https://cursiv.ru/articles/2007/04/17/o-tom-kak-biznesmen-zlatkin-ser-ivchesmash/"} target={"_blank"}>обанкротилось</a>.
                  Промышленный кластер на&nbsp;его месте существует до&nbsp;сих пор: &laquo;ТексИнж&raquo; <a href={"https://тексинж.рф/"} target={"_blank"}>называет</a> себя преемником ЗЧМ,
                  тогда как под брендом &laquo;БМ&nbsp;ЗЧМ&raquo; работает <a href={"https://ivsintepon37.ru/"} target={"_blank"}>&laquo;лидер по&nbsp;производству нетканых материалов в&nbsp;Ивановской области&raquo;</a>.
                  Кроме того, для желающих задержаться в&nbsp;промышленном кластере есть <a href={"http://гостиница-ариэль.рф/"} target={"_blank"}>гостиница &laquo;Ариэль&raquo;</a>,
                  где в&nbsp;номере обеспечат всем необходимым (даже платяной шкаф есть!) и, если нужно, закажут такси.
                </p>
              </ArticleBlock>
              <ArticleBlock>
                <p>
                  И&nbsp;&laquo;ТексИнж&raquo;, и&nbsp;БМ&nbsp;ЗЧМ, и&nbsp;&laquo;Ариэль&raquo; находятся по&nbsp;адресу: город Иваново, улица Павла Большевикова, дом 27, &mdash;
                  отличаются только номерами строений. Улица Павла Большевикова&nbsp;&mdash; одна из&nbsp;немногих в&nbsp;Сластихе с&nbsp;названием
                  без порядкового номера: с&nbsp;северо-запада на&nbsp;юго-восток тут проходят Лагерные, с&nbsp;юго-запада на&nbsp;северо-восток &mdash;
                  Санаторные. Лагерные улицы названы &laquo;по&nbsp;расположенным невдалеке пионерским лагерям&raquo;&nbsp;&mdash; тем, что были за&nbsp;рекой
                  Харинка, в&nbsp;зелёной зоне около современного Загородного шоссе. Санаторные улицы названы &laquo;по&nbsp;находившемуся
                  поблизости детскому туберкулёзному санаторию&raquo;, видимо, располагавшемуся в&nbsp;зелёной зоне около реки.
                  Сегодня это парк Харинка, а&nbsp;санатория там уже нет.
                </p>
                <p>
                  Имя Павла Большевикова на&nbsp;карте района <a href={"https://ivgoradm.ru/spravochnik/streets?T=1&A="} target={"_blank"}>появилось</a> в&nbsp;1976,
                  после его смерти. Большевиков&nbsp;&mdash; член коммунистической партии и&nbsp;почётный житель города, а&nbsp;главное&nbsp;&mdash; &laquo;организатор
                  комсомола в&nbsp;Иваново-Вознесенске&raquo;. Вероятно, поэтому все 3&nbsp;Лагерные улицы в&nbsp;Сластихе пересекаются с&nbsp;улицей Большевикова.
                </p>
              </ArticleBlock>
            </div>
          </MapBoxContainer>
        </Chapter>

        <Chapter title={"И это не всё"}>
          <ArticleBlock>
            <p>
              Это лишь малая часть Иванова: Сортировка и&nbsp;Сластиха&nbsp;&mdash; только часть Советского района, а&nbsp;Фряньково&nbsp;&mdash; один
              из&nbsp;множества в&nbsp;Октябрьском. В&nbsp;городе есть ещё Ленинский и&nbsp;Фрунзенский районы, никак тут не&nbsp;освещённые,
              а&nbsp;в&nbsp;них свои микрорайоны и&nbsp;улицы.
            </p>
            <img src={"map.png"} style={{width:'100%'}} />
          </ArticleBlock>
          <ArticleBlock>
            <p>
              В&nbsp;Иванове много улиц со&nbsp;значимыми или забавными названиями и&nbsp;немало смыслов в&nbsp;том, как эти улицы пересекаются.
              Например, в&nbsp;Соснево посчитали не&nbsp;только улицы, но&nbsp;и&nbsp;проезды, а&nbsp;в&nbsp;Ленинском и&nbsp;Фрунзенском районе есть улицы
              Станкостроителей, Домостроителей и&nbsp;проспект (просто) Строителей. Безусловно, не&nbsp;каждая улица в&nbsp;городе названа
              в&nbsp;честь событий или героев революций, но&nbsp;названных таким образом достаточно, чтобы проследить историю города
              конца 19-го и&nbsp;большей части 20-го веков.
            </p>
            <p>
              История Иванова гораздо шире революций: всего за&nbsp;несколько десятилетий в&nbsp;начале прошлого века
              город прошёл путь от&nbsp;ненумерованных домов до&nbsp;упорядоченно-революционной советизации. Сегодня в&nbsp;Ивановской
              области действуют общественные инициативы по&nbsp;возвращению улицам исторических названий. До&nbsp;официальных
              переименований доходит редко, чаще рядом с&nbsp;адресными ставят информационные указатели.
              Так, минимум с&nbsp;2011&nbsp;на панорамах &laquo;Яндекса&raquo; в&nbsp;центре Иванова зафиксированы адресные таблички с&nbsp;актуальными и&nbsp;историческими названиями улиц.
              В&nbsp;2025 похожие <a href={"https://www.ivanovonews.ru/news/1369345/"} target={"_blank"}>появились</a> в&nbsp;Кинешме.
            </p>
          </ArticleBlock>
        </Chapter>
      </main>
    </>
  )
}

export default App
