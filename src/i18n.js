import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          footer: {
            tagline: 'Ukrainian folk instrument ensemble, Tallinn'
          },
          reviews: {
            title: 'What our listeners say',
            readMore: 'Read more',
            showLess: 'Show less',
            showMore: 'More reviews',
            showOriginal: 'Show original',
            showTranslation: 'Show translation',
            reviewLanguage: 'Review language',
            viewSource: 'View post',
            sources: {
              facebook: 'Facebook',
              youtube: 'YouTube',
              messenger: 'Message',
              email: 'Email',
              website: 'Website',
              in_person: 'In person',
              other: 'Review'
            },
            languages: {
              ru: 'русский',
              et: 'eesti',
              en: 'English',
              uk: 'українська'
            }
          },
          seo: {
            homeTitle: 'DIBROVA — Ukrainian folk instrument ensemble in Tallinn',
            homeDescription: 'DIBROVA is a Ukrainian folk instrument ensemble from Tallinn: domras, bandura and guitar. Folk, classical and contemporary music. Concerts, photos, videos and contacts.',
            concertsDescription: 'Upcoming and past concerts of the DIBROVA ensemble in Tallinn and Estonia: dates, venues and tickets.',
            galleryDescription: 'Photos and videos from concerts and performances of the DIBROVA ensemble.',
            contactDescription: 'Contact the DIBROVA ensemble: invitations to perform, collaboration and questions.'
          },
          nav: {
            home: 'Home',
            concerts: 'Concerts',
            gallery: 'Gallery',
            contact: 'Contact'
          },
          common: {
            loading: 'Loading',
            back: 'Back'
          },
          home: {
            title: 'About Us',
            heading: 'DIBROVA — Ukrainian Folk Instrument Ensemble',
            description: '<p>The <strong>DIBROVA</strong> Ukrainian Folk Instrument Ensemble was founded in 2000 in Tallinn by music and singing enthusiast <strong>Lidiya Kirilyuk</strong>.</p><p>In 2010, the ensemble was led by <strong>Natalia Voronova</strong>, a graduate of the <strong>Rostov Conservatory</strong> and a five-row button accordion player, who elevated the group to a higher professional level.</p><p>Since 2023, the ensemble has been directed by <strong>Olena Duminika</strong>, a graduate of the <strong>Odesa Conservatory</strong> specializing in the domra. <strong>Olena</strong> is also the author of all <strong>DIBROVA\'s</strong> arrangements.</p><p>The ensemble\'s repertoire includes folk, classical, and contemporary music. In recent years, many professional musicians have joined <strong>DIBROVA</strong>, allowing the ensemble to perform even the most complex works of world classical music.</p><p>The ensemble is primarily composed of domras, which are the analogs of the violin, viola, and cello. A true highlight of the group is the unique Ukrainian folk instrument bandura, played by <strong>Liudmyla Gramyak</strong>, a graduate of the <strong>Lviv Music Academy</strong>.</p><p><strong>DIBROVA</strong> is a laureate of international competitions.</p><p>Ensemble members:</p><ul><li><strong>Olena Duminika</strong> (artistic director, domra-prima, bouzouki)<br><small>Odesa Conservatory named after A. Nezhdanova</small></li><li><strong>Natalia Skrypnyk</strong> (domra-prima)<br><small>Kalynivka Music School</small></li><li><strong>Iryna Vinogradova</strong> (domra-prima)<br><small>Zaporizhzhia State Music College named after P. Maiboroda; H. S. Skovoroda Kharkiv National Pedagogical University</small></li><li><strong>Iryna Butkova</strong> (domra-tenor)<br><small>Lviv National Music Academy named after M. Lysenko</small></li><li><strong>Ivan Ishchenko</strong> (domra-bass, guitar)<br><small>Donetsk State Music Academy named after S. Prokofiev</small></li><li><strong>Liudmyla Gramyak</strong> (bandura)<br><small>Lviv National Music Academy named after M. Lysenko</small></li><li><strong>Oleksandr Nevsky</strong> (classical guitar)<br><small>Tallinn Music and Ballet School (MUBA)</small></li><li><strong>Galina Morozova</strong> (classical guitar)</li></ul>'
          },
          concerts: {
            title: 'Concerts',
            upcoming: 'Upcoming Concerts',
            past: 'Past Concerts',
            noUpcoming: 'No upcoming concerts at the moment',
            noPast: 'No past concerts',
            date: 'Date',
            time: 'Time',
            venue: 'Venue',
            price: 'Price',
            buyTickets: 'Buy Tickets',
            notFound: 'Concert not found',
            fetchError: 'Failed to load concert details',
            free: 'Free',
            moreInfo: 'More details',
            followFacebook: 'New concerts are announced on our Facebook page'
          },
          contact: {
            title: 'Contact Us',
            description: 'Have questions? We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
            form: {
              name: 'Name',
              email: 'Email',
              message: 'Message',
              send: 'Send Message',
              success: 'Message sent successfully!',
              error: 'An error occurred. Please try again.'
            },
            info: {
              email: 'Email',
              phone: 'Phone',
              address: 'Address'
            }
          },
          gallery: {
            title: "Gallery",
            photos: "Photos",
            videos: "Videos",
            noAlbums: "No albums found",
            loadMore: "Load more"
          }
        }
      },
      ru: {
        translation: {
          footer: {
            tagline: 'Ансамбль украинских народных инструментов, Таллин'
          },
          reviews: {
            title: 'Отзывы слушателей',
            readMore: 'Читать полностью',
            showLess: 'Свернуть',
            showMore: 'Ещё отзывы',
            showOriginal: 'Показать оригинал',
            showTranslation: 'Показать перевод',
            reviewLanguage: 'Язык отзыва',
            viewSource: 'Открыть источник',
            sources: {
              facebook: 'Facebook',
              youtube: 'YouTube',
              messenger: 'Сообщение',
              email: 'Письмо',
              website: 'Сайт',
              in_person: 'Лично',
              other: 'Отзыв'
            },
            languages: {
              ru: 'русский',
              et: 'eesti',
              en: 'English',
              uk: 'українська'
            }
          },
          seo: {
            homeTitle: 'DIBROVA — ансамбль украинских народных инструментов, Таллин',
            homeDescription: 'DIBROVA — ансамбль украинских народных инструментов из Таллина: домры, бандура, гитара. Народная, классическая и современная музыка. Концерты, фото, видео и контакты.',
            concertsDescription: 'Предстоящие и прошедшие концерты ансамбля DIBROVA в Таллине и Эстонии: даты, места, билеты.',
            galleryDescription: 'Фото и видео с концертов и выступлений ансамбля DIBROVA.',
            contactDescription: 'Связаться с ансамблем DIBROVA: приглашения на выступления, сотрудничество и вопросы.'
          },
          nav: {
            home: 'Главная',
            concerts: 'Концерты',
            gallery: 'Галерея',
            contact: 'Контакты'
          },
          common: {
            loading: 'Загрузка',
            back: 'Назад'
          },
          home: {
            title: 'О нас',
            heading: 'DIBROVA — ансамбль украинских народных инструментов',
            description: '<p>Ансамбль украинских народных инструментов <strong>DIBROVA</strong> был создан в 2000 году в Таллине любителем музыки и пения <strong>Лидией Кирилюк</strong>.</p><p>В 2010 году руководителем ансамбля стала выпускница <strong>Ростовской консерватории</strong>, исполнительница на пятирядной гармони <strong>Наталия Воронова</strong>, которая вывела коллектив на более высокий профессиональный уровень.</p><p>С 2023 года ансамблем руководит <strong>Олена Думиника</strong>, окончившая <strong>Одесскую консерваторию</strong> по классу домры. <strong>Олена</strong> также является автором всех аранжировок ансамбля.</p><p>Репертуар <strong>DIBROVA</strong> включает произведения народной, классической и современной музыки. В последние годы к ансамблю присоединилось множество профессиональных музыкантов, благодаря чему коллектив исполняет даже самые сложные произведения мировой классики.</p><p>Основу состава ансамбля составляют домры, являющиеся аналогами скрипки, альта и виолончели. Настоящим украшением коллектива является уникальный украинский народный инструмент бандура, на котором играет выпускница <strong>Львовской музыкальной академии</strong> <strong>Людмила Грамяк</strong>.</p><p><strong>DIBROVA</strong> является лауреатом международных конкурсов.</p><p>Участники ансамбля:</p><ul><li><strong>Олена Думиника</strong> (художественный руководитель, домра-прима, бузуки)<br><small>Одесская консерватория им. А. В. Неждановой</small></li><li><strong>Наталия Скрипник</strong> (домра-прима)<br><small>Калиновская музыкальная школа</small></li><li><strong>Ирина Виноградова</strong> (домра-прима)<br><small>Запорожское государственное музыкальное училище им. П. И. Майбороды; Харьковский национальный педагогический университет им. Г. С. Сковороды</small></li><li><strong>Ирина Буткова</strong> (домра-тенор)<br><small>Львовская национальная музыкальная академия им. Н. В. Лысенко</small></li><li><strong>Иван Ищенко</strong> (домра-бас, гитара)<br><small>Донецкая государственная музыкальная академия им. С. С. Прокофьева</small></li><li><strong>Людмила Грамяк</strong> (бандура)<br><small>Львовская национальная музыкальная академия им. Н. В. Лысенко</small></li><li><strong>Олександр Невский</strong> (классическая гитара)<br><small>Таллинская школа музыки и балета (MUBA)</small></li><li><strong>Галина Морозова</strong> (классическая гитара)</li></ul>'
          },
          concerts: {
            title: 'Концерты',
            upcoming: 'Предстоящие концерты',
            past: 'Прошедшие концерты',
            noUpcoming: 'На данный момент нет предстоящих концертов',
            noPast: 'Нет прошедших концертов',
            date: 'Дата',
            time: 'Время',
            venue: 'Место проведения',
            price: 'Цена',
            buyTickets: 'Купить билеты',
            notFound: 'Концерт не найден',
            fetchError: 'Ошибка загрузки информации о концерте',
            free: 'Бесплатно',
            moreInfo: 'Подробнее',
            followFacebook: 'Анонсы новых концертов — на нашей странице в Facebook'
          },
          contact: {
            title: 'Свяжитесь с нами',
            description: 'Есть вопросы? Мы будем рады вам помочь. Отправьте нам сообщение, и мы ответим как можно скорее.',
            form: {
              name: 'Имя',
              email: 'Email',
              message: 'Сообщение',
              send: 'Отправить',
              success: 'Сообщение успешно отправлено!',
              error: 'Произошла ошибка. Пожалуйста, попробуйте еще раз.'
            },
            info: {
              email: 'Email',
              phone: 'Телефон',
              address: 'Адрес'
            }
          },
          gallery: {
            title: "Галерея",
            photos: "Фотографии",
            videos: "Видео",
            noAlbums: "Альбомов не найдено",
            loadMore: "Загрузить ещё"
          }
        }
      },
      et: {
        translation: {
          footer: {
            tagline: 'Ukraina rahvapillide ansambel, Tallinn'
          },
          reviews: {
            title: 'Kuulajate tagasiside',
            readMore: 'Loe edasi',
            showLess: 'Näita vähem',
            showMore: 'Veel tagasisidet',
            showOriginal: 'Näita originaali',
            showTranslation: 'Näita tõlget',
            reviewLanguage: 'Tagasiside keel',
            viewSource: 'Vaata postitust',
            sources: {
              facebook: 'Facebook',
              youtube: 'YouTube',
              messenger: 'Sõnum',
              email: 'E-kiri',
              website: 'Veebileht',
              in_person: 'Isiklikult',
              other: 'Tagasiside'
            },
            languages: {
              ru: 'русский',
              et: 'eesti',
              en: 'English',
              uk: 'українська'
            }
          },
          seo: {
            homeTitle: 'DIBROVA — Ukraina rahvapillide ansambel Tallinnas',
            homeDescription: 'DIBROVA on Ukraina rahvapillide ansambel Tallinnast: domrad, bandura ja kitarr. Rahvamuusika, klassika ja kaasaegne muusika. Kontserdid, fotod, videod ja kontaktid.',
            concertsDescription: 'Ansambli DIBROVA tulevased ja möödunud kontserdid Tallinnas ja Eestis: kuupäevad, toimumiskohad ja piletid.',
            galleryDescription: 'Fotod ja videod ansambli DIBROVA kontsertidelt ja esinemistelt.',
            contactDescription: 'Võta ühendust ansambliga DIBROVA: esinemiskutsed, koostöö ja küsimused.'
          },
          nav: {
            home: 'Avaleht',
            concerts: 'Kontserdid',
            gallery: 'Galerii',
            contact: 'Kontakt'
          },
          common: {
            loading: 'Laadimine',
            back: 'Tagasi'
          },
          home: {
            title: 'Meist',
            heading: 'DIBROVA — Ukraina rahvapillide ansambel',
            description: '<p><strong>DIBROVA</strong> Ukraina rahvapillide ansambel loodi 2000. aastal Tallinnas muusika ja laulmise entusiasti <strong>Lidiya Kirilyuki</strong> poolt.</p><p>2010. aastal sai ansambli juhiks <strong>Natalia Voronova</strong>, kes on lõpetanud <strong>Rostovi Konservatooriumi</strong> ja mängib viierealist nuppakordionit. Tema juhtimisel saavutas ansambel kõrgema professionaalse taseme.</p><p>Alates 2023. aastast juhib ansamblit <strong>Olena Duminika</strong>, kes on lõpetanud <strong>Odessa Konservatooriumi</strong> domra erialal. <strong>Olena</strong> on ka kõigi <strong>DIBROVA</strong> seadetööde autor.</p><p>Ansambli repertuaar hõlmab rahvamuusikat, klassikalist ja kaasaegset muusikat. Viimastel aastatel on <strong>DIBROVA</strong>-ga liitunud mitmeid professionaalseid muusikuid, tänu kellele suudab ansambel esitada ka maailma klassika kõige keerukamaid teoseid.</p><p>Ansambli põhikoosseisu moodustavad domrad, mis on viiulite, vioolade ja tšellode analoogid. Ansambli tõeliseks pärliks on ainulaadne Ukraina rahvapill bandura, mida mängib <strong>Liudmyla Gramyak</strong>, kes on lõpetanud <strong>Lvivi Muusikaakadeemia</strong>.</p><p><strong>DIBROVA</strong> on rahvusvaheliste konkursside laureaat.</p><p>Ansambli liikmed:</p><ul><li><strong>Olena Duminika</strong> (kunstiline juht, domra-prima, buzuk)<br><small>A. Neždanova nimeline Odessa Konservatoorium</small></li><li><strong>Natalia Skrypnyk</strong> (domra-prima)<br><small>Kalõnivka muusikakool</small></li><li><strong>Iryna Vinogradova</strong> (domra-prima)<br><small>P. Maiboroda nimeline Zaporižžja Riiklik Muusikakolledž; H. Skovoroda nimeline Harkivi Rahvuslik Pedagoogikaülikool</small></li><li><strong>Iryna Butkova</strong> (domra-tenor)<br><small>M. Lõssenko nimeline Lvivi Rahvuslik Muusikaakadeemia</small></li><li><strong>Ivan Ishchenko</strong> (domra-bass, kitarr)<br><small>S. Prokofjevi nimeline Donetski Riiklik Muusikaakadeemia</small></li><li><strong>Liudmyla Gramyak</strong> (bandura)<br><small>M. Lõssenko nimeline Lvivi Rahvuslik Muusikaakadeemia</small></li><li><strong>Oleksandr Nevsky</strong> (klassikaline kitarr)<br><small>Tallinna Muusika- ja Balletikool (MUBA)</small></li><li><strong>Galina Morozova</strong> (klassikaline kitarr)</li></ul>'
          },
          concerts: {
            title: 'Kontserdid',
            upcoming: 'Tulevased kontserdid',
            past: 'Möödunud kontserdid',
            noUpcoming: 'Hetkel tulevasi kontserte pole',
            noPast: 'Möödunud kontserte pole',
            date: 'Kuupäev',
            time: 'Aeg',
            venue: 'Toimumiskoht',
            price: 'Hind',
            buyTickets: 'Osta piletid',
            notFound: 'Kontserti ei leitud',
            fetchError: 'Kontserdi andmete laadimine ebaõnnestus',
            free: 'Tasuta',
            moreInfo: 'Loe lähemalt',
            followFacebook: 'Uutest kontsertidest anname teada meie Facebooki lehel'
          },
          contact: {
            title: 'Võta meiega ühendust',
            description: 'Kas teil on küsimusi? Meil on hea meel teiega suhelda. Saatke meile sõnum ja vastame teile esimesel võimalusel.',
            form: {
              name: 'Nimi',
              email: 'Email',
              message: 'Sõnum',
              send: 'Saada',
              success: 'Sõnum on edukalt saadetud!',
              error: 'Tekkis viga. Palun proovige uuesti.'
            },
            info: {
              email: 'Email',
              phone: 'Telefon',
              address: 'Aadress'
            }
          },
          gallery: {
            title: "Galerii",
            photos: "Pildid",
            videos: "Videos",
            noAlbums: "No albums found",
            loadMore: "Load more"
          }
        }
      },
      uk: {
        translation: {
          footer: {
            tagline: 'Ансамбль українських народних інструментів, Таллінн'
          },
          reviews: {
            title: 'Відгуки слухачів',
            readMore: 'Читати повністю',
            showLess: 'Згорнути',
            showMore: 'Більше відгуків',
            showOriginal: 'Показати оригінал',
            showTranslation: 'Показати переклад',
            reviewLanguage: 'Мова відгуку',
            viewSource: 'Відкрити джерело',
            sources: {
              facebook: 'Facebook',
              youtube: 'YouTube',
              messenger: 'Повідомлення',
              email: 'Лист',
              website: 'Сайт',
              in_person: 'Особисто',
              other: 'Відгук'
            },
            languages: {
              ru: 'русский',
              et: 'eesti',
              en: 'English',
              uk: 'українська'
            }
          },
          seo: {
            homeTitle: 'DIBROVA — ансамбль українських народних інструментів, Таллінн',
            homeDescription: 'DIBROVA — ансамбль українських народних інструментів з Таллінна: домри, бандура, гітара. Народна, класична та сучасна музика. Концерти, фото, відео та контакти.',
            concertsDescription: 'Майбутні та минулі концерти ансамблю DIBROVA в Таллінні та Естонії: дати, місця, квитки.',
            galleryDescription: 'Фото та відео з концертів і виступів ансамблю DIBROVA.',
            contactDescription: 'Зв’язатися з ансамблем DIBROVA: запрошення на виступи, співпраця та запитання.'
          },
          nav: {
            home: 'Головна',
            concerts: 'Концерти',
            gallery: 'Галерея',
            contact: 'Контакти'
          },
          common: {
            loading: 'Завантаження',
            back: 'Назад'
          },
          home: {
            title: 'Про нас',
            heading: 'DIBROVA — ансамбль українських народних інструментів',
            description: '<p>Ансамбль українських народних інструментів <strong>DIBROVA</strong> був створений у 2000 році в Таллінні любителем музики та співу <strong>Лідією Кирилюк</strong>.</p><p>У 2010 році керівником ансамблю стала випускниця <strong>Ростовської консерваторії</strong>, виконавиця на п\'ятирядній гармоні <strong>Наталія Воронова</strong>, яка вивела колектив на вищий професійний рівень.</p><p>З 2023 року ансамблем керує <strong>Олена Думініка</strong>, яка закінчила <strong>Одеську консерваторію</strong> за спеціальністю «домра». <strong>Олена</strong> також є авторкою всіх аранжувань ансамблю.</p><p>Репертуар <strong>DIBROVA</strong> включає твори народної, класичної та сучасної музики. В останні роки до ансамблю приєдналося багато професійних музикантів, завдяки чому колектив виконує навіть найскладніші твори світової класики.</p><p>Основу складу ансамблю становлять домри, які є аналогами скрипки, альта та віолончелі. Справжньою окрасою колективу є унікальний український народний інструмент бандура, на якій грає випускниця <strong>Львівської музичної академії</strong> <strong>Людмила Грам\'як</strong>.</p><p><strong>DIBROVA</strong> є лауреатом міжнародних конкурсів.</p><p>Учасники ансамблю:</p><ul><li><strong>Олена Думініка</strong> (художній керівник, домра-прима, бузукі)<br><small>Одеська консерваторія ім. А. В. Нежданової</small></li><li><strong>Наталія Скрипник</strong> (домра-прима)<br><small>Калинівська музична школа</small></li><li><strong>Ірина Виноградова</strong> (домра-прима)<br><small>Запорізьке державне музичне училище ім. П. І. Майбороди; Харківський національний педагогічний університет ім. Г. С. Сковороди</small></li><li><strong>Ірина Буткова</strong> (домра-тенор)<br><small>Львівська національна музична академія ім. М. В. Лисенка</small></li><li><strong>Іван Іщенко</strong> (домра-бас, гітара)<br><small>Донецька державна музична академія ім. С. Прокоф\'єва</small></li><li><strong>Людмила Грам\'як</strong> (бандура)<br><small>Львівська національна музична академія ім. М. В. Лисенка</small></li><li><strong>Олександр Невський</strong> (класична гітара)<br><small>Таллінська школа музики та балету (MUBA)</small></li><li><strong>Галина Морозова</strong> (класична гітара)</li></ul>'
          },
          concerts: {
            title: 'Концерти',
            upcoming: 'Майбутні концерти',
            past: 'Минулі концерти',
            noUpcoming: 'На даний момент немає майбутніх концертів',
            noPast: 'Немає минулих концертів',
            date: 'Дата',
            time: 'Час',
            venue: 'Місце проведення',
            price: 'Ціна',
            buyTickets: 'Купити квитки',
            notFound: 'Концерт не знайдено',
            fetchError: 'Помилка завантаження інформації про концерт',
            free: 'Безкоштовно',
            moreInfo: 'Детальніше',
            followFacebook: 'Анонси нових концертів — на нашій сторінці у Facebook'
          },
          contact: {
            title: 'Зв\'яжіться з нами',
            description: 'Є питання? Ми будемо раді вам допомогти. Надішліть нам повідомлення, і ми відповімо якнайшвидше.',
            form: {
              name: 'Ім\'я',
              email: 'Email',
              message: 'Повідомлення',
              send: 'Надіслати',
              success: 'Повідомлення успішно надіслано!',
              error: 'Сталася помилка. Будь ласка, спробуйте ще раз.'
            },
            info: {
              email: 'Email',
              phone: 'Телефон',
              address: 'Адреса'
            }
          },
          gallery: {
            title: "Галерея",
            photos: "Фотографії",
            videos: "Відео",
            noAlbums: "Альбомів не знайдено",
            loadMore: "Завантажити ще"
          }
        }
      }
    },
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false
    }
  });

// Атрибут lang у <html> — по текущему языку сайта (важно для поисковиков)
const setHtmlLang = (lng) => {
  if (lng && typeof document !== 'undefined') {
    document.documentElement.lang = lng.split('-')[0];
  }
};
setHtmlLang(i18n.resolvedLanguage || i18n.language);
i18n.on('languageChanged', setHtmlLang);

export default i18n; 