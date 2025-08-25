import React from 'react'
import Layout from '../../layout/layout'

const Dostavka = () => {
    return (
        <>
            <Layout className="layoutdis"></Layout>

            {/* Категории */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-[50px] mt-[10vh] px-4 text-center">
                <p>Завтраки</p>
                <p>Raw</p>
                <p>Холодные закуски</p>
                <p>Брускетты</p>
                <p>К вину</p>
                <p>Салаты</p>
                <p>Супы</p>
                <p>Паста и ризотто</p>
                <p>Мясо</p>
                <p>Рыба</p>
                <p>Grill</p>
                <p>Мангал</p>
                <p>Гарниры</p>
            </div>

            {/* Карточки блюд */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-[20px] mt-[20px] px-4">
                {Array.from({ length: 11 }).map((_, i) => (
                    <div
                        key={i}
                        className="w-[90%] sm:w-[45%] md:w-[30%] lg:w-[20%] h-[50vh] text-center shadow-2xl"
                    >
                        <img className="w-full h-[60%] object-cover" src="/public/image/Rectangle 57.png" alt="" />
                        <p className="w-[80%] mx-auto mt-2">Яичница-глазунья из трех яиц</p>
                        <span className="block mt-1">250 ₽</span>
                        <button className="vkorzinu mt-2">В корзину</button>
                    </div>
                ))}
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
                        <p>Санкт-Петербург, Северная дорога, 11</p>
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

export default Dostavka
