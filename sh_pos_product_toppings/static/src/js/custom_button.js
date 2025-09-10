/**@odoo-module **/
// 
// import { Dialog } from "@web/core/dialog/dialog";
// import { _t } from "@web/core/l10n/translation";
// import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
// import { patch } from "@web/core/utils/patch";
// // import { TextInputPopup } from "@pos_custom/js/text_input_popup";
// import { rpc } from "@web/core/network/rpc";


// patch(ControlButtons.prototype, {
//     async onClickPopupSingleField() {
//         this.dialog.add(TextInputPopup, {

//             title: _t("To Apply Discount, Enter CNIC"),
//             placeholder: _t("Enter CNIC"),
//             getPayload: async (code) => {
//                 let cnic = code.trim();

//                 // Validation Logic
//                 if (cnic.length !== 13 || isNaN(cnic)) {
//                     this.dialog.add(Dialog, {
//                         title: _t("CNIC ERROR"),
//                         body: _t("CNIC must be a 13-digit number without dashes"),
//                     });
//                     return;
//                 }

//                 const order = this.pos.get_order();
//                 const orderLines = order.get_orderlines();
//                 try {
//                     const result = await rpc(
//                         "/pos/validate_emp_discount",
//                         { cnic },
//                     );
//                     if (result.success) {
//                         orderLines.forEach(line => {
//                             //line.set_unit_price(line.product_id.price_for_employee || line.product_id.lst_price); // Update the price
//                             line.set_unit_price(line.product_id.price_for_employee || line.product_id.lst_price); // Update the price
//                         });
//                         //                        order.cnic = cnic;
//                     } else {
//                         this.dialog.add(Dialog, {
//                             title: _t("ERROR"),
//                             body: _t(result.message),
//                         });
//                         return;
//                     }
//                 } catch (error) {
//                     this.dialog.add(Dialog, {
//                         title: _t("SYSTEM ERROR"),
//                         body: _t("Currently, some services are unavailable. Please wait for a while and try again. If the issue persists for an extended period, please contact the administrator."),
//                     });
//                     return;
//                 }

//                 console.log('Ready to use cnic:', cnic);
//             },
//         });
//     },
// });

/** @odoo-module */
// import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
// import { InfoPopup } from "./Topping_popup";
// import { makeAwaitable } from "@point_of_sale/app/store/make_awaitable_dialog";
// import { patch } from "@web/core/utils/patch";
// import { _t } from "@web/core/l10n/translation";
// patch(ControlButtons.prototype, {
//     async onClickPopup() {
//         const order = this.pos.get_order();
//         const payload = await makeAwaitable(this.dialog, InfoPopup, {
//             title: _t("Custom Popup!"),
//             order: order,
//         });
//     }
// });
/** @odoo-module */

import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { makeAwaitable } from "@point_of_sale/app/store/make_awaitable_dialog";
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { InfoPopup } from "./Topping_popup";   // your popup component

patch(ControlButtons.prototype, {
    async onClickPopup() {
        const order = this.pos.get_order();
        const line = order?.get_selected_orderline();
        const product = line?.get_product();

        if (!order || !product) {
            console.warn("⚠️ No order or product found for toppings popup");
            return;
        }

        // open toppings popup with selected product
        const result = await makeAwaitable(this.dialog, InfoPopup, {
            title: _t("Select Toppings"),
            order,
            product,
        });

        if (result && result.confirmed) {
            console.log("✅ Selected toppings:", result.payload);
            // you can attach toppings to the line here
            line.set_toppings(result.payload);
        }
    },
});


// patch(ControlButtons.prototype, {
//     async onClickPopup() {
//         const order = this.pos.get_order();
//         const product = '';
//         // this.pos.db.get_product_by_id?.(1);  
//         // 👆 Replace `1` with the product you want (or use order.selected_product)

//         if (!order || !product) {
//             console.warn("⚠️ No order or product found for toppings popup");
//             return;
//         }

//         const payload = await makeAwaitable(this.dialog, InfoPopup, {
//             title: _t("Select Toppings"),
//             order: order,
//             product: product,  // <-- required by popup props
//         });

//         console.log("✅ Toppings popup result:", payload);
//     },
// });
