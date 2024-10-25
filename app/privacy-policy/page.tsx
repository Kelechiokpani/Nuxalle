import React from "react";
import Footer from "@/components/organisms/footer";
import { icons } from "@/public/assets/icons";
import Logo from "@/components/atoms/logo";

export default function Page() {
  return (
    <main className="max-w-[1440px] mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center my-[30px] mx-[50px]">
        <Logo variation="dark"/>
        <a href="#" className="flex items-center text-sm">
          <div>{icons.help}</div>
          <p>Help</p>
        </a>
      </header>
      <a href="#" className="mx-[50px] flex items-center gap-2 my-3 text-sm">
        {icons.leftCaret}
        <p>Back</p>
      </a>
      {/* Body */}
      <section className="container text-justify">
        <div className="text-center mb-10">
          <h1 className="font-bold text-[40px] md:text-[50px]">
            Terms & Conditions
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Sit ornare tempus morbi
            egestas viverra nunc est maecenas.{" "}
          </p>
        </div>
        {/*  */}

        <div>
          <p className=" mb-10">
            Lorem ipsum dolor sit amet consectetur. Risus condimentum faucibus
            platea habitant dolor nec amet. Aliquet fringilla risus gravida
            tristique vitae neque tincidunt feugiat. Non suspendisse nec tortor
            tincidunt et lacus ac magna. Proin egestas adipiscing pharetra urna
            luctus convallis. Amet tellus et urna dui mi rutrum sed. Tincidunt
            purus dictum nunc suspendisse pulvinar iaculis euismod orci vitae.
            Tellus auctor morbi semper libero eget at in arcu. Etiam adipiscing
            sollicitudin dui integer. Diam neque tempor nunc eget id. <br />{" "}
            Vitae volutpat amet sit maecenas gravida metus quis pellentesque.
            Nisl nisl nec nulla lectus a eget tortor maecenas. In lectus leo
            faucibus metus urna massa ut tincidunt. Non non id integer orci diam
            quam. Libero ac aliquam varius nunc. Etiam ullamcorper ut platea
            porttitor egestas pellentesque purus. Urna gravida tortor dignissim
            habitasse neque. In augue vel nisi tincidunt pharetra hac amet sit.
            Pretium venenatis nunc dui semper orci lectus. In eleifend aliquam
            auctor et quis etiam sed fringilla. Lacinia enim proin malesuada ut
            massa blandit arcu libero id. Nulla duis sollicitudin consectetur
            quis. Amet rhoncus elementum laoreet nam tellus sit mi. <br />{" "}
            Imperdiet sed tempus odio in duis elementum aliquam consectetur.
            Amet nisi mattis risus nisi fermentum eget maecenas neque nascetur.
            Condimentum nisl tempus tellus egestas ac iaculis porta egestas
            quisque. Tempus in vitae elit venenatis feugiat quam. Accumsan magna
            risus eget ultricies et ligula faucibus. Convallis in condimentum
            faucibus sit viverra. Aenean nisi nunc ac elementum placerat
            faucibus id leo. At lacus suspendisse et non ut netus aliquam.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-xl mb-5">License</h3>
          <p className="mb-10 ">
            Lorem ipsum dolor sit amet consectetur. In nascetur adipiscing sed
            at dui elementum est nec. Vestibulum pharetra non vulputate sed.
            Adipiscing nisi fermentum donec donec sit in. Egestas lobortis
            volutpat eget amet amet tellus. Dui arcu enim neque tincidunt
            rhoncus non habitasse eu elit. Amet elementum eu pellentesque amet
            donec at. Pellentesque sed condimentum felis donec tincidunt massa
            nisl orci. Pulvinar tincidunt nec non aliquet vehicula vitae amet
            semper. Tempor feugiat dui habitant morbi interdum tincidunt orci
            ultricies. Duis donec quisque nulla nisl nibh a venenatis ac. Quam
            sollicitudin volutpat eget mattis turpis.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-5">Security</h3>

          <ul className="mb-10  list-disc list-inside ">
            <li>
              Lorem ipsum dolor sit amet consectetur. Netus ultrices leo
              pellentesque mi. Pretium parturient sem molestie dui. Imperdiet.
            </li>
            <li>
              Lorem ipsum dolor sit amet consectetur. Netus ultrices leo
              pellentesque mi. Pretium parturient sem molestie dui. Imperdiet.
            </li>
            <li>
              Lorem ipsum dolor sit amet consectetur. Netus ultrices leo
              pellentesque mi. Pretium parturient sem molestie dui. Imperdiet.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-5">License</h3>
          <p className="mb-10">
            Lorem ipsum dolor sit amet consectetur. In nascetur adipiscing sed
            at dui elementum est nec. Vestibulum pharetra non vulputate sed.
            Adipiscing nisi fermentum donec donec sit in. Egestas lobortis
            volutpat eget amet amet tellus. Dui arcu enim neque tincidunt
            rhoncus non habitasse eu elit. Amet elementum eu pellentesque amet
            donec at. Pellentesque sed condimentum felis donec tincidunt massa
            nisl orci. Pulvinar tincidunt nec non aliquet vehicula vitae amet
            semper. Tempor feugiat dui habitant morbi interdum tincidunt orci
            ultricies. Duis donec quisque nulla nisl nibh a venenatis ac. Quam
            sollicitudin volutpat eget mattis turpis.
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
