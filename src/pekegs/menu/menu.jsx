import React from 'react';

const Menu = () => {
  return (
    <>
      {/* Navbar */}
      <div className="navbar p-4 sm:p-6 bg-gray-100">
        <div className="max-w-5xl mx-auto px-2 sm:px-4">
          <h2 className="menuh2 text-xl sm:text-2xl md:text-3xl font-bold text-center md:text-left">
            Видовой ресторан Food Exxe Relo на Крестовском острове
          </h2>
        </div>
      </div>

      {/* О ресторане */}
      <div className="mt-8 sm:mt-12 max-w-5xl mx-auto px-3">
        <h3 className="text-lg sm:text-xl font-semibold mb-6 text-center sm:text-left">
          О ресторане ____
        </h3>
        <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-10">
          <h2 className="w-full md:w-[35%] text-[28px] sm:text-[40px] font-bold text-center md:text-left">
            Food Exxe Relo
          </h2>
          <p className="w-full md:w-[60%] leading-relaxed text-sm sm:text-base">
            Sed vel ornare ut rhoncus, ac ut nibh. Amet at sit et nibh. In lectus phasellus non
            ornare eget velit. Facilisi urna, tristique dui, rhoncus, dolor. Tincidunt enim
            gravida dignissim leo pulvinar sit volutpat nulla vestibulum. Morbi pellentesque enim
            massa laoreet vel id. Lectus ac, facilisis neque turpis. Morbi massa enim nullam sem
            vehicula. Amet quis pellentesque enim porttitor lectus interdum. Nisi, faucibus
            pharetra at porttitor. Fringilla luctus pretium in viverra. In adipiscing tempor amet
            malesuada ullamcorper ut sagittis. Dui, scelerisque vulputate risus massa dictum. Cras
            at quis in eu, faucibus feugiat vel. At.
          </p>
        </div>
      </div>

      {/* Меню */}
      <div className="mt-12 sm:mt-16 max-w-5xl mx-auto px-3">
        <h3 className="text-lg sm:text-xl font-semibold mb-6 text-center sm:text-left">Меню ____</h3>
        <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-10">
          <h2 className="w-full md:w-[35%] text-[28px] sm:text-[40px] font-bold text-center md:text-left">
            Меню
          </h2>
          <p className="w-full md:w-[60%] leading-relaxed text-sm sm:text-base">
            At faucibus nullam mauris vitae ut non. Augue libero non nibh nec, et eget erat.
            Nascetur nunc neque, varius massa aliquam interdum turpis massa. Ac tortor aliquam
            risus, interdum nisl mauris sit. Ut placerat fermentum pellentesque ac at. Vitae
            venenatis faucibus urna mi eget vitae quam eu. Euismod sed mauris id turpis iaculis.
            Erat rutrum dolor, vitae morbi. Nunc cras cras aliquet blandit faucibus massa sagittis
            semper.
          </p>
        </div>
      </div>

      {/* Карточки меню */}
      <div className="flex flex-col sm:flex-row gap-8 sm:gap-10 justify-center mt-12 sm:mt-16">
        <div className="text-center">
          <img
            className="w-[180px] sm:w-[200px] h-[180px] sm:h-[200px] object-cover mx-auto"
            src="/image/Rectangle 42 (1).png"
            alt="Основное меню"
          />
          <p className="mt-2 text-sm sm:text-base">Основное меню ______</p>
        </div>
        <div className="text-center">
          <img
            className="w-[180px] sm:w-[200px] h-[180px] sm:h-[200px] object-cover mx-auto"
            src="/image/Rectangle 40.png"
            alt="Барная карта"
          />
          <p className="mt-2 text-sm sm:text-base">Барная карта ______</p>
        </div>
      </div>

      {/* Доставка */}
      <div className="mt-12 sm:mt-16 px-3 md:ml-[10%] lg:ml-[27%]">
        <h2 className="text-xl sm:text-2xl font-semibold text-center md:text-left">Доставка ___</h2>
        <div className="flex flex-col md:flex-row justify-center md:gap-[100px] mt-6">
          <div>
            <h2 className="font-bold text-[24px] sm:text-[30px] mt-[20px] sm:mt-[30px] text-center md:text-left">
              Служба доставки
            </h2>
          </div>
          <div>
            <p className="w-full md:w-[45%] text-sm sm:text-base">
              Phasellus diam, ultrices lobortis integer et. Diam, purus vel sagittis, non, a. In
              risus, venenatis enim vitae mauris aliquet orci. Consectetur nibh interdum nullam ut
              lobortis eu etiam sem. Et in vitae pellentesque non, lectus orci natoque faucibus
              suspendisse. Semper aliquam id et ultrices velit donec lacus. In odio sit nibh
              volutpat cras placerat sit feugiat dignissim. Rutrum et suspendisse tortor, lobortis
              eleifend in fringilla. Egestas cursus imperdiet cursus dui, nulla id massa.
              Hendrerit nam enim semper porttitor imperdiet diam semper. Nulla sit etiam cras morbi
              enim elementum euismod sapien.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button className="w-[100px] bg-amber-200 p-1.5 text-sm">Подробнее</button>
              <button className="text-sm">Условия доставки</button>
            </div>
          </div>
        </div>
      </div>

      {/* Контакты */}
      <div className="pb-[20px] mt-[50px] sm:mt-[100px] ml-0 sm:ml-[100px] text-[24px] sm:text-[30px] text-center sm:text-left">
        <h2>контакты ____</h2>
      </div>

      <div className="flex flex-col lg:flex-row justify-around gap-8 lg:gap-0 px-3">
        <div>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="w-[200px]">
              <h2 className="text-[24px] sm:text-[30px]">2 мин</h2>
              <p className="text-sm sm:text-base">из центра Санкт-Петербурга</p>
            </div>
            <div className="w-[200px]">
              <h2 className="text-[24px] sm:text-[30px]">12 мин</h2>
              <p className="w-[70%] text-sm sm:text-base">из города Зеленогорск</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 mt-[30px] sm:mt-[50px]">
            <div className="w-[200px]">
              <h2 className="text-[24px] sm:text-[30px]">2 мин</h2>
              <p className="text-sm sm:text-base">из центра Санкт-Петербурга</p>
            </div>
            <div className="w-[200px]">
              <h2 className="text-[24px] sm:text-[30px]">12 мин</h2>
              <p className="w-[70%] text-sm sm:text-base">из города Зеленогорск</p>
            </div>
          </div>
        </div>

        <div className="text-center lg:text-left">
          <img
            className="mx-auto lg:ml-[100px] w-[250px] sm:w-[350px] lg:w-auto"
            src="/public/image/Rectangle 43.png"
            alt=""
          />
          <div className="sankpeterburg mt-4">
            <p>Санкт-Петербург, Северная дорога, 11 </p>
            <p>+7 (921) 777-77-77</p>
            <p>Время работы</p>
            <span>Вск-Чт</span>
            <span> с 12:00 до 23:00</span>
            <br />
            <span>Пт-Сб</span>
            <span> с 12:00 до 03:00</span>
            <br />
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-[30px] sm:mt-[40px]">
              <button className="bronstolika">Бронь столика</button>
              <button className="zadatVopros">Задать вопрос</button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="footer mt-12 sm:mt-16 px-3 flex flex-col sm:flex-row items-center justify-between gap-4">
        <img src="/public/image/Vector (7).png" alt="" className="w-[120px] sm:w-auto" />
        <p className="text-sm sm:text-base">Политика конфиденциальности</p>
        <div className="flex gap-[10px]">
          <img src="/public/image/mastercard-svgrepo-com 1.png" alt="" className="w-[40px]" />
          <img src="/public/image/mir-svgrepo-com 1.png" alt="" className="w-[40px]" />
          <img src="/public/image/Vector (8).png" alt="" className="w-[40px]" />
        </div>
        <p className="text-sm sm:text-base">Дизайн d-e-n.ru</p>
      </div>
    </>
  );
};

export default Menu;
