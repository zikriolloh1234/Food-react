import React from 'react'

const Bronstolika = () => {
  return (
    <>
      {/* Кнопки */}
      <button className="bronstolika ml-[10px] mt-[10px]">Бронь столика</button>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-[50px] mt-[20px] ml-[10px] divbutton">
        <button className="bronstolika border-r-[1px]">Подробнее</button>
        <button>Условия доставки</button>
      </div>

      {/* Первый футер */}
      <div className="footer mt-[10px] flex flex-col items-center gap-2">
        <img src="/public/image/Vector (7).png" alt="" />
        <p>Политика конфиденциальности</p>
        <p>Дизайн d-e-n.ru</p>
      </div>

      {/* Контакты */}
      <div className="pb-[20px] mt-[100px] text-[30px] text-center md:text-left md:ml-[100px]">
        <h2>контакты ____</h2>
      </div>

      <div className="flex flex-col lg:flex-row justify-around gap-10 px-4">
        <div>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="w-[200px]">
              <h2 className="text-[30px]">2 мин</h2>
              <p>из центра Санкт-Петербурга</p>
            </div>
            <div className="w-[200px]">
              <h2 className="text-[30px]">12 мин</h2>
              <p className="w-[70%]">из города Зеленогорск</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 mt-[30px]">
            <div className="w-[200px]">
              <h2 className="text-[30px]">2 мин</h2>
              <p>из центра Санкт-Петербурга</p>
            </div>
            <div className="w-[200px]">
              <h2 className="text-[30px]">12 мин</h2>
              <p className="w-[70%]">из города Зеленогорск</p>
            </div>
          </div>
        </div>

        <div className="text-center lg:text-left">
          <img className="mx-auto lg:ml-[100px]" src="/public/image/Rectangle 43.png" alt="" />
          <div className="sankpeterburg mt-4">
            <p>Санкт-Петербург, Северная дорога, 11 </p>
            <p>+7 (921) 777-77-77</p>
            <p>Время работы</p>
            <span>Вск-Чт </span>
            <span>с 12:00 до 23:00</span><br />
            <span>Пт-Сб </span>
            <span>с 12:00 до 03:00</span><br />
            <div className="flex flex-col sm:flex-row gap-[20px] mt-[40px] justify-center lg:justify-start">
              <button className="bronstolika">Бронь столика</button>
              <button className="zadatVopros">Задать вопрос</button>
            </div>
          </div>
        </div>
      </div>

      {/* Форма + карточка блюда */}
      <div className="flex flex-col lg:flex-row gap-10 px-4 mt-10">
        <div className="inputs w-full lg:w-[50%]">
          <input className="w-[85%] border p-2" type="text" placeholder="имя" /><br /><br />
          <input className="w-[50%] border p-2" type="text" placeholder="Гостей" />
        </div>

        <div className="w-full lg:w-[20%] h-auto text-center shadow-2xl">
          <img className="w-full" src="/public/image/Rectangle 57.png" alt="" />
          <p className="w-[80%] mx-auto mt-2">Яичница-глазунья из трех яиц</p>
          <span className="block mt-2">250 ₽</span>
          <button className="vkorzinu mt-2">В корзину</button>
        </div>
      </div>

      {/* Футер */}
      <div className="footer flex flex-col items-center gap-4 mt-10 px-4">
        <img src="/public/image/Vector (7).png" alt="" />
        <p>Политика конфиденциальности</p>
        <div className="flex gap-[10px]">
          <img src="/public/image/mastercard-svgrepo-com 1.png" alt="" />
          <img src="/public/image/mir-svgrepo-com 1.png" alt="" />
          <img src="/public/image/Vector (8).png" alt="" />
        </div>
        <p>Дизайн d-e-n.ru</p>
      </div>
    </>
  )
}

export default Bronstolika
