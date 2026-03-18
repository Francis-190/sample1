sap.ui.define([
    "sap/ui/core/mvc/Controller",
    
], (Controller) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit() {

             jQuery.ajax({
                url: "/vechilePricingData/odata/v4/vechileprocing-apis/RegionMasterSet",  
                method: "GET",                  
                contentType: "application/json",
                success: function (oData) {
                    console.log("Success:", oData);
                },
                error: function (oError) {
                    console.error("Error:", oError);
                }
            });
        }
    });
});