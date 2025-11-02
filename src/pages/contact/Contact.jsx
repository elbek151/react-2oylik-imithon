import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div>
    <div className="continer">
      <div className="aloqaAsosiy">
      <div className="yolBoshlanishi">
        <span>Bosh sahifa</span> / <span className="faolSahifa">Aloqa</span>
      </div>
      <div className="aloqaQismi">
        <div className="aloqaMalumotlari">
          <div className="aloqaKartasi">
            <div className="ikonkaTelefon">📞</div>
            <div className="sarlavha">Bizga Qo'ng'iroq Qiling</div>
            <p>Biz har doim 24/7 mavjudmiz.</p>
            <p>Telefon: +8801611112222</p>
            <hr />
          </div>
          <div className="aloqaKartasi">
            <div className="ikonkaPochta">✉️</div>
            <div className="sarlavha">Bizga Yozing</div>
            <p>Formani to'ldiring va biz 24 soat ichida bog'lamiz.</p>
            <p>Email: customer@exclusive.com</p>
            <p>Email: support@exclusive.com</p>
          </div>
        </div>
        <form className="aloqaForma">
          <input
            type="text"
            placeholder="Ismingiz *"
            required
            className="matnKiritish"
          />
          <input
            type="email"
            placeholder="Emailingiz *"
            required
            className="matnKiritish"
          />
          <input
            type="tel"
            placeholder="Telefon raqamingiz *"
            required
            className="matnKiritish"
          />
          <textarea
            placeholder="Xabaringiz"
            className="matnHududi"
          ></textarea>
          <button type="submit" className="yuborishTugmasi">
            Xabar Yuborish
          </button>
        </form>
      </div>
    </div>
</div>  
    </div>
  );
}

export default Contact;
