import React from 'react'

const Oplata = () => {
  return (
    <>
      {/* Категории */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-[50px] mt-[10vh] px-4 text-center">
        <p>Завтраки </p>
        <p>Raw</p>
        <p>Холодные закуски</p>
        <p>Брускетты </p>
        <p>К вину </p>
        <p>Салаты</p>
        <p>Супы</p>
        <p>Паста и ризотто </p>
        <p>Мясо</p>
        <p>Рыба </p>
        <p>Grill </p>
        <p>Мангал </p>
        <p>Гарниры</p>
      </div>

      {/* Карточка блюда */}
      <div className="mt-[40px] flex flex-col lg:flex-row justify-around gap-10 px-4">
        <div className="w-full lg:w-[35%]">
          <img className="w-full" src="/public/image/Rectangle 57.png" alt="" />

          <div className="flex justify-around gap-[15px] mt-[10px]">
            <img className="w-[30%]" src="/public/image/Rectangle 57.png" alt="" />
            <img className="w-[30%]" src="/public/image/Rectangle 57.png" alt="" />
            <img className="w-[30%]" src="/public/image/Rectangle 57.png" alt="" />
          </div>
        </div>

        <div className="w-full lg:w-[55%]">
          <h3 className="text-lg font-semibold">Яичница-глазунья из трех яиц</h3>
          <hr className="my-2" />
          <span>250 ₽ / </span>
          <span>400 грамм</span>
          <h3 className="mt-4 font-semibold">Количество порций:</h3>
          <div className="flex items-center gap-4 mt-2">
            <img src="/public/image/Frame 30.png" alt="" />
            <button className="vkorzinu">В корзину</button>
          </div>
          <hr className="my-4" />
          <h2 className="text-lg font-bold">Сделать еще вкуснее</h2>

          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="mt-4">
              <p className="font-medium">Тигровые креветки 60 г</p>
              <div className="flex justify-between items-center">
                <h2>450 ₽</h2>
                <input type="checkbox" />
              </div>
            </div>
          ))}
        </div>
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

export default Oplata
