{
    'name': "POS custom button addes ",
    'version': '18.0.0.0',
    'category': 'Point of Sale',
    'author': 'Vengateshwaran.S',
    'company':"Cielo Digital Solutions limited",
    'depends': ['base', 'point_of_sale','pos_restaurant'],
    'data': [
        # 'views/config_view.xml',
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            "pos_custom/static/src/js/custom_button.js",
            "pos_custom/static/src/xml/custom_button.xml",
            "pos_custom/static/src/js/text_input_popup.js",
            "pos_custom/static/src/xml/text_input_popup.xml"
      
       
        ],
    },
    'license': 'OPL-1',
    'installable': True,
    'application': False,
    'auto_install': False,
   
}