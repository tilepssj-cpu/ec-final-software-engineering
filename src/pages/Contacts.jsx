import PageTitle from '../components/PageTitle'
import ContactForm from '../components/ContactForm'
import { contacts } from '../data/contacts'
import { usePageTitle } from '../hooks/usePageTitle'

function Contacts() {
  usePageTitle('Контакты')
  return (
    <section className="container page">
      <PageTitle title="Контакты" subtitle="Задайте вопрос о поступлении или учёбе — мы ответим на email." />

      <div className="contacts">
        <div>
          <dl className="contacts__list">
            <div><dt>Адрес</dt><dd>{contacts.address}</dd></div>
            <div><dt>Телефон</dt><dd><a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${contacts.email}`}>{contacts.email}</a></dd></div>
            <div><dt>Часы работы</dt><dd>{contacts.hours}</dd></div>
          </dl>
          <iframe
            className="contacts__map"
            title="Карта: как нас найти"
            src={contacts.mapUrl}
            loading="lazy"
          />
        </div>

        <div className="contacts__form">
          <h2>Задать вопрос</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export default Contacts
