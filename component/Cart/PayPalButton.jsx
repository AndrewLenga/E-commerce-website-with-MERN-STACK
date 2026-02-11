import React from 'react'
import {PayPalButtons, PayPalScriptProvide, PayPalScriptProvider} from "@paypal/react-paypal-js"

const PayPalButton = () => {
  return 
  <PayPalScriptProvider 
    options={{"client-id" : 
        "ARfxAtGZ6JQpm_hmpJwCAIAS6jOc8RS7T2_PVezWJYP-aI0P1e2C5aKyZoARpp9-37-9OaLP5w7YC8_r",
        }}
        >

  <PayPalButtons 
  style={{layout: "vertical"}}
  createOrder={(data, actions) => {
    return actions.order.create({
        purchase_units: [{amount: {value: amount}}]
    })
  }}
  onApprove={(data, actions) => {
    return actions.order.capture().then(onSuccess)
  }}
  onError={onError}
  />
 </PayPalScriptProvider> 
};
export default PayPalButton;