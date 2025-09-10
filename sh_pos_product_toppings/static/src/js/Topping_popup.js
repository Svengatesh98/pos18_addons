


// import { Dialog } from "@web/core/dialog/dialog";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { Component, useState } from "@odoo/owl";
// export class InfoPopup extends Component {
//     static template = "sh_pos_product_toppings.InfoPopup";
//     static components = { Dialog };
//     setup() {
//         this.pos = usePos();
//         // const partner = this.props.order.get_partner?.() || {}; 
//         this.state = useState({
            
//             // customer: partner.name ?? "", 
//             // notes: this.props.order.general_note || "",
//         });
//     }
//     async confirm() {
//         this.props.getPayload(this.state);
//         this.props.close();
//     }
// }

// import { Dialog } from "@web/core/dialog/dialog";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { Component, useState } from "@odoo/owl";
// export class InfoPopup extends Component {
//     static template = "sh_pos_product_toppings.InfoPopup";
//     static components = { Dialog };
//     setup() {
//         this.pos = usePos();
//         console.log("this.pos", this.pos);
//         const partner = this.props.order.get_partner?.() || {};
//         let allProducts = this.pos.models["product.product"];
//         let toppings = allProducts.filter((p) => p.sh_is_global_topping);
//         console.log("✅ Global Toppings Found:", toppings);
//         this.state = useState({
//             toppings: toppings,
//         });
//     }
//     async confirm() {
//         this.props.getPayload(this.state);
//         this.props.close();
//     }
// }


import { Dialog } from "@web/core/dialog/dialog";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { Component, useState } from "@odoo/owl";
import { ProductCard } from "@point_of_sale/app/generic_components/product_card/product_card";

export class InfoPopup extends Component {
    static template = "sh_pos_product_toppings.InfoPopup";
    static components = { Dialog, ProductCard };

    static props = {
        order: Object,
        product: Object, // main product (e.g., Pizza)
        getPayload: Function,
        close: Function,
        title: { type: String, optional: true },
    };

    setup() {
        this.pos = usePos();
        let allProducts = this.pos.models["product.product"] || [];

        // Filter only toppings
        let toppings = allProducts.filter((p) => p.sh_is_global_topping);

        console.log("✅ Global Toppings:", toppings);

        // State to track selected toppings (multiple allowed)
        this.state = useState({
            selectedToppings: [],
            toppings: toppings,
        });
    }

    toggleTopping(topping) {
        const selected = this.state.selectedToppings;
        if (selected.includes(topping)) {
            this.state.selectedToppings = selected.filter((t) => t !== topping);
        } else {
            this.state.selectedToppings = [...selected, topping];
        }
    }
// addProductToOrder
    confirm() {
        const order = this.pos.get_order();
        if (order && this.state.selectedToppings.length > 0) {
            this.state.selectedToppings.forEach((topping) => {
                // order.add_product(topping, { extras: { is_topping: true } });
                   order.addProductToOrder(topping, { extras: { is_topping: true } });
            });
        }
        this.props.getPayload(this.state);
        this.props.close();
    }
}
