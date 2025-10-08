import { useState } from 'react';
import AddLocationRoundedIcon from '@mui/icons-material/AddLocationRounded';
import EmailContact from './EmailContact.jsx';
import ForwardToInboxRoundedIcon from '@mui/icons-material/ForwardToInboxRounded';
import LocalPhoneRoundedIcon from '@mui/icons-material/LocalPhoneRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado:', formData);
  };

  const InputField = ({ label, name, type = 'text', placeholder }) => (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-semibold text-textBrown mb-1">
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        value={formData[name]}
        onChange={handleChange}
        required
        className="w-full p-3 border border-details rounded-xl shadow-inner-sm focus:border-primary focus:ring focus:ring-primary/30 transition duration-300 bg-bgLight"
      />
    </div>
  );

  return (
    <section id="contactMe" className="max-w-5xl mx-auto px-4 py-12">
      <div className="container mx-auto px-4 max-w-6xl">

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-title mb-3">
            Hablemos de tu Proyecto
          </h2>
          <p className="text-lg text-cardDesc max-w-2xl mx-auto">
            Estamos listos para escucharte. Completa el formulario o utiliza nuestra información de contacto para empezar.
          </p>
        </div>

        {/* GRID DE DOS COLUMNAS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start lg:items-center">

          {/* COLUMNA 1: FORMULARIO DE CONTACTO */}
          <div className="lg:order-1 p-6 md:p-10 bg-white rounded-2xl shadow-xl border border-details flex flex-col gap-6 justify-start h-fit">
            <h3 className="text-2xl font-bold text-title mb-6">Envíanos un mensaje</h3>

            <EmailContact />
          </div>

          {/* COLUMNA 2: INFORMACIÓN ADICIONAL Y MAPA/REDES */}
          <div className="lg:order-2 flex flex-col gap-8">

            {/* INFORMACIÓN DE CONTACTO */}
            <div className="p-6 md:p-8 bg-bgSVG rounded-2xl shadow-md border border-details/30 h-fit">
              <h3 className="text-xl md:text-2xl font-bold text-title mb-5 text-center md:text-left">
                Información Directa
              </h3>

              <ul className="flex flex-col gap-4 text-textBrown">
                <li className="flex items-start gap-3">
                  <AddLocationRoundedIcon className="text-primary/80 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-textDark">Dirección</p>
                    <p className="text-sm text-cardDesc leading-snug">
                      Bv Ramírez 1156, Nogoyá, Argentina
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <LocalPhoneRoundedIcon className="text-primary/80 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-textDark">Teléfono</p>
                    <a
                      href="tel:+543435578195"
                      className="text-sm text-cardDesc hover:text-primary transition-colors"
                    >
                      +54 3435 578195
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <ForwardToInboxRoundedIcon className="text-primary/80 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-textDark">Correo</p>
                    <a
                      href="mailto:contacto@artemisa-pvc.com"
                      className="text-sm text-cardDesc hover:text-primary transition-colors"
                    >
                      contacto@artemisa-pvc.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <ScheduleRoundedIcon className="text-primary/80 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-textDark">Horario</p>
                    <p className="text-sm text-cardDesc leading-snug">
                      Lunes a Viernes: 8:00–12:00 <br /> Sábados: 15:30–19:30
                    </p>
                  </div>
                </li>
              </ul>
            </div>


            {/* MAPA (IFRAME) */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-details/30 aspect-video">
              <iframe
                title="Ubicación de Artemisa PVC en Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3369.1472674263323!2d-59.78933128803275!3d-32.3884111438049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b1359973e635ad%3A0xcbc58d4424cad22e!2sBlvd.%20Ram%C3%ADrez%201156%2C%20E3150%20Nogoy%C3%A1%2C%20Entre%20R%C3%ADos!5e0!3m2!1ses!2sar!4v1759938905614!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
