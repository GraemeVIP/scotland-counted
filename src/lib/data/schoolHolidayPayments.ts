export const holidays = ["Christmas 2026", "February 2027", "Easter 2027", "Summer 2027"] as const;
export type Holiday = typeof holidays[number];
export type HolidayPayment = { when?: string; rates?: [primary: number, secondary: number]; note?: string };
export type SchoolSupport = { apply: string; guide: string; note: string; breaks: Partial<Record<Holiday, HolidayPayment>> };

// Dates are council payment notices. A school closure is not a payment date.
export const schoolSupport: Record<string, SchoolSupport> = {
  "aberdeen-city": {
    "apply": "https://www.aberdeencity.gov.uk/council-services/education-childcare-and-young-people/school-meals/",
    "guide": "https://committees.aberdeencity.gov.uk/documents/s162070/AC2501%20-%20Allowances.pdf#page=10",
    "note": "The council describes supermarket vouchers sent by Groupcall. Check your school messages and ask the school if yours is missing.",
    "breaks": {}
  },
  "aberdeenshire": {
    "apply": "https://www.aberdeenshire.gov.uk/schools/school-info/assistance/free-school-meals/",
    "guide": "https://www.aberdeenshire.gov.uk/schools/school-info/assistance/free-school-meals/",
    "note": "Apply for help based on income and send proof of benefits. Scottish Child Payment alone does not cover the holidays for P6 or P7.",
    "breaks": {}
  },
  "angus": {
    "apply": "https://www.angus.gov.uk/schools_and_young_people/free_school_meals_and_school_clothing_grants",
    "guide": "https://www.angus.gov.uk/schools_and_young_people/free_school_meals_and_school_clothing_grants",
    "note": "Check the clothing grant for P1 to P5 or free meals based on income for older children. The October payment is not a guide to the Christmas amount.",
    "breaks": {}
  },
  "argyll-and-bute": {
    "apply": "https://www.argyll-bute.gov.uk/council-tax-and-benefits/benefits-and-grants/free-school-meals-and-clothing-grant",
    "guide": "https://www.argyll-bute.gov.uk/council-tax-and-benefits/benefits-and-grants/free-school-meals-and-clothing-grant",
    "note": "Apply for free meals or a clothing grant even if your child gets a free lunch at school. Scottish Child Payment alone does not cover the holidays.",
    "breaks": {}
  },
  "city-of-edinburgh": {
    "apply": "https://www.edinburgh.gov.uk/food-clothing/free-school-meals-school-clothing-grants",
    "guide": "https://www.edinburgh.gov.uk/food-clothing/free-school-meals-school-clothing-grants/5",
    "note": "Check the account on your school grant form. The holiday income limit can be lower than for school lunches. Edinburgh does not backdate payments.",
    "breaks": {
      "Christmas 2026": {
        "when": "14 December 2026",
        "rates": [
          30,
          30
        ]
      },
      "February 2027": {
        "rates": [
          12.5,
          12.5
        ]
      },
      "Easter 2027": {
        "rates": [
          27.5,
          27.5
        ]
      },
      "Summer 2027": {
        "rates": [
          87.5,
          87.5
        ]
      }
    }
  },
  "clackmannanshire": {
    "apply": "https://www.clacks.gov.uk/learning/freeschoolmeals/",
    "guide": "https://www.clacks.gov.uk/learning/freeschoolmeals/",
    "note": "The council normally pays on the Thursday before the break. Apply for help based on income even if lunches are already free.",
    "breaks": {}
  },
  "dumfries-and-galloway": {
    "apply": "https://www.dumfriesandgalloway.gov.uk/schools-learning/schools/school-meals/free-school-meals",
    "guide": "https://www.dumfriesandgalloway.gov.uk/news/2026/december-2026-holiday-food-payment",
    "note": "Apply by 18 December for Christmas help based on family income. Existing awards and claims approved by 11 December have the earlier payment date.",
    "breaks": {
      "Christmas 2026": {
        "when": "By 18 December 2026 for earlier awards",
        "rates": [
          30,
          30
        ],
        "note": "Later qualifying applications are paid after the holidays."
      }
    }
  },
  "dundee-city": {
    "apply": "https://www.dundeecity.gov.uk/service-area/children-and-families-service/education/school-meals",
    "guide": "https://www.dundeecity.gov.uk/service-area/children-and-families-service/education/school-meals",
    "note": "Ask the school meals team to check your award and the bank details on file. We could not verify a current holiday rate.",
    "breaks": {}
  },
  "east-ayrshire": {
    "apply": "https://www.east-ayrshire.gov.uk/EducationAndLearning/Schools/School-handbook/School-meals.aspx",
    "guide": "https://www.east-ayrshire.gov.uk/EducationAndLearning/Schools/School-handbook/School-meals.aspx",
    "note": "The council describes £2.50 per eligible weekday for children who get free meals based on income. Check your award for the days covered.",
    "breaks": {}
  },
  "east-dunbartonshire": {
    "apply": "https://www.eastdunbarton.gov.uk/services/a-z-of-services/primary-secondary-and-early-years-education/school-clothing-grant-and-free-meals-application/",
    "guide": "https://www.eastdunbarton.gov.uk/services/a-z-of-services/primary-secondary-and-early-years-education/school-clothing-grant-and-free-meals-application/",
    "note": "Apply each school year. If you get Universal Credit, the holiday earnings limit is £885 a month. A child can get free school lunches and still miss out on holiday help.",
    "breaks": {}
  },
  "east-lothian": {
    "apply": "https://www.eastlothian.gov.uk/children-families-and-education/schools-and-learning/help-funding/free-school-meals-and-clothing-grants",
    "guide": "https://www.eastlothian.gov.uk/children-families-and-education/schools-and-learning/help-funding/free-school-meals-and-clothing-grants/free-school-meal-holiday-payments",
    "note": "You need an award based on income. Check the bank details on your application. Applications after 18 December do not count for Christmas.",
    "breaks": {
      "Christmas 2026": {
        "when": "18 December 2026 for earlier awards",
        "rates": [
          25.85,
          25.85
        ],
        "note": "Registered before 9 December? The council lists 18 December. New claims processed from 10 to 18 December are due by 13 January 2027."
      }
    }
  },
  "east-renfrewshire": {
    "apply": "https://www.eastrenfrewshire.gov.uk/free-school-meals",
    "guide": "https://www.eastrenfrewshire.gov.uk/free-school-meals",
    "note": "Check your award for this school year with the council. Ask whether it covers holiday support as well as school lunches.",
    "breaks": {}
  },
  "falkirk": {
    "apply": "https://www.falkirk.gov.uk/benefits/free-school-meals-and-school-clothing-grants",
    "guide": "https://www.falkirk.gov.uk/benefits/free-school-meals-and-school-clothing-grants",
    "note": "Use the joint meals and clothing form. A free lunch through Scottish Child Payment alone does not qualify. The council pays into the account on the form or sends a cheque.",
    "breaks": {
      "Christmas 2026": {
        "when": "18 December 2026",
        "rates": [
          22.5,
          22.5
        ]
      },
      "February 2027": {
        "when": "10 February 2027",
        "rates": [
          5,
          5
        ]
      },
      "Easter 2027": {
        "when": "2 April 2027",
        "rates": [
          25,
          25
        ]
      }
    }
  },
  "fife": {
    "apply": "https://www.fife.gov.uk/education/schools-in-fife/free-school-meals-and-clothing-grants",
    "guide": "https://www.fife.gov.uk/education/schools-in-fife/free-school-meals-and-clothing-grants/school-holiday-payment",
    "note": "Fife pays automatically if you get free meals based on benefits. Free lunches based on school year or Scottish Child Payment alone do not count.",
    "breaks": {
      "Christmas 2026": {
        "when": "23 December 2026",
        "rates": [
          27.5,
          27.5
        ]
      }
    }
  },
  "glasgow-city": {
    "apply": "https://www.glasgow.gov.uk/schoolsandlearning",
    "guide": "https://www.glasgow.gov.uk/article/2492/Clothing-Grants-Free-School-Meals",
    "note": "Check that the council has an award based on your income. Free lunches at primary school alone do not qualify your child for holiday help.",
    "breaks": {}
  },
  "highland": {
    "apply": "https://www.highland.gov.uk/benefits-money-help/free-school-meals-clothing-grants",
    "guide": "https://www.highland.gov.uk/schoolmealsandclothinggrants",
    "note": "Payments are made in advance. If you already qualify through a clothing grant, there is no separate holiday form. Check the council’s rules for your child’s year.",
    "breaks": {}
  },
  "inverclyde": {
    "apply": "https://www.inverclyde.gov.uk/education-and-learning/schools/www-dwp-gov-uk",
    "guide": "https://www.inverclyde.gov.uk/education-and-learning/schools/www-dwp-gov-uk?chapter=3",
    "note": "Use the free meals and clothing grant form for this school year. Ask the council to confirm which holidays your award covers.",
    "breaks": {}
  },
  "midlothian": {
    "apply": "https://www.midlothian.gov.uk/info/878/schools/117/free_school_meals_and_clothing_grants",
    "guide": "https://www.midlothian.gov.uk/info/878/schools/117/free_school_meals_and_clothing_grants/2",
    "note": "Apply for free meals on low income grounds through the combined school grant form. For a missing payment call 0131 271 3655.",
    "breaks": {
      "Christmas 2026": {
        "when": "17 December 2026",
        "rates": [
          25.3,
          30.8
        ]
      }
    }
  },
  "moray": {
    "apply": "https://www.moray.gov.uk/learning-and-education/schools/education-grants-and-bursaries/free-school-meals-and-clothing-grants/",
    "guide": "https://www.moray.gov.uk/learning-and-education/schools/education-grants-and-bursaries/free-school-meals-and-clothing-grants/",
    "note": "Check the bank account on your application. An award based on family income is needed. The holiday rules can differ from the school lunch rules.",
    "breaks": {
      "Christmas 2026": {
        "when": "22 December 2026",
        "rates": [
          25.5,
          29
        ]
      },
      "February 2027": {
        "when": "9 February 2027",
        "rates": [
          5.1,
          5.8
        ]
      }
    }
  },
  "na-h-eileanan-siar": {
    "apply": "https://www.cne-siar.gov.uk/education-and-learning/forms",
    "guide": "https://www.cne-siar.gov.uk/education-and-learning/forms",
    "note": "Ask the Comhairle about holiday support based on household income. Its past awards do not tell us the payment date this year.",
    "breaks": {}
  },
  "north-ayrshire": {
    "apply": "https://www.north-ayrshire.gov.uk/education-and-learning/grants-and-allowances/fsmcg",
    "guide": "https://www.north-ayrshire.gov.uk/education-and-learning/grants-and-allowances/fsmcg",
    "note": "Check that your award was active on the date shown below. The council uses your clothing grant bank details. Use its enquiry form if those have changed.",
    "breaks": {
      "Christmas 2026": {
        "when": "By 18 December 2026",
        "note": "Eligible application needed on 10 December."
      },
      "Easter 2027": {
        "when": "By 25 March 2027",
        "note": "Eligible application needed on 15 March."
      }
    }
  },
  "north-lanarkshire": {
    "apply": "https://www.northlanarkshire.gov.uk/schools-and-learning/school-meals/free-school-meals-and-clothing-grants",
    "guide": "https://www.northlanarkshire.gov.uk/schools-and-learning/school-meals/free-school-meal-holiday-payments",
    "note": "You need an award based on income. Allow five working days from issue. Without bank details the council posts a PayPoint voucher. Use the holiday payment contact below if it is late.",
    "breaks": {
      "Christmas 2026": {
        "when": "Issued 21 December 2026",
        "rates": [
          27.5,
          27.5
        ]
      }
    }
  },
  "orkney-islands": {
    "apply": "https://www.orkney.gov.uk/benefits-council-tax-and-money/financial-support-for-school-children-and-students/free-school-meals-and-clothing-allowance",
    "guide": "https://www.orkney.gov.uk/benefits-council-tax-and-money/financial-support-for-school-children-and-students/free-school-meals-and-clothing-allowance",
    "note": "Ask the council what help is available during the break. We could not verify a separate cash payment for this holiday.",
    "breaks": {}
  },
  "perth-and-kinross": {
    "apply": "https://www.pkc.gov.uk/freeschoolmeals",
    "guide": "https://www.pkc.gov.uk/freeschoolmeals",
    "note": "Ask the council how to register for help during the break and whether it will be a payment or a voucher.",
    "breaks": {}
  },
  "renfrewshire": {
    "apply": "https://www.renfrewshire.gov.uk/education-schools-and-adult-learning/free-school-meals-holiday-meal-payments-and-clothing-grants",
    "guide": "https://www.renfrewshire.gov.uk/education-schools-and-adult-learning/free-school-meals-holiday-meal-payments-and-clothing-grants/free-school-meals-and-holiday-meal-payments-primary-pupils",
    "note": "The published rate is £2.35 per eligible weekday. Renew your application each year. The council uses the bank details on the form and does not backdate payments.",
    "breaks": {}
  },
  "scottish-borders": {
    "apply": "https://www.scotborders.gov.uk/clothing-meals-transport/free-school-meals-help-schoolwear",
    "guide": "https://www.scotborders.gov.uk/clothing-meals-transport/free-school-meals-help-schoolwear",
    "note": "Apply for school meals based on income. A free lunch at school on its own does not give you holiday support.",
    "breaks": {}
  },
  "shetland-islands": {
    "apply": "https://www.shetland.gov.uk/support-pupils/ema-bursaries-financial-support/4",
    "guide": "https://www.shetland.gov.uk/support-pupils/ema-bursaries-financial-support/5",
    "note": "The council pays in advance for eligible free meal and clothing grant awards. Some nursery children qualify too. For a missing payment call 01595 743844.",
    "breaks": {
      "Christmas 2026": {
        "when": "18 December 2026",
        "rates": [
          27.2,
          27.2
        ]
      },
      "February 2027": {
        "when": "12 February 2027",
        "rates": [
          7.5,
          7.5
        ]
      },
      "Easter 2027": {
        "when": "26 March 2027",
        "rates": [
          22.5,
          22.5
        ]
      }
    }
  },
  "south-ayrshire": {
    "apply": "https://www.south-ayrshire.gov.uk/article/59802/Free-school-meals-and-clothing-grant",
    "guide": "https://www.south-ayrshire.gov.uk/article/59803/Free-school-meals-and-clothing-grant-application-26-27",
    "note": "The council asks families who qualify on income grounds to apply even if the child gets a free lunch in P1 to P5. It uses the details to make holiday payments.",
    "breaks": {}
  },
  "south-lanarkshire": {
    "apply": "https://www.southlanarkshire.gov.uk/education-benefits/school-clothing-grants-free-school-meals",
    "guide": "https://www.southlanarkshire.gov.uk/education-benefits/school-clothing-grants-free-school-meals/3",
    "note": "No extra form if you already qualify through income. Check your clothing grant bank details or use the council’s payment enquiry form.",
    "breaks": {
      "Christmas 2026": {
        "when": "18 December 2026",
        "rates": [
          25,
          25
        ]
      }
    }
  },
  "stirling": {
    "apply": "https://www.stirling.gov.uk/schools-and-learning/schools/free-school-meals-and-clothing-grant/",
    "guide": "https://www.stirling.gov.uk/schools-and-learning/schools/free-school-meals-and-clothing-grant/",
    "note": "Apply even if lunches are free in P1 to P5. Scottish Child Payment on its own does not give P6 and P7 pupils holiday payments.",
    "breaks": {}
  },
  "west-dunbartonshire": {
    "apply": "https://www.west-dunbarton.gov.uk/schools-and-learning/school-and-educational-grants/free-school-meals-and-clothing-grant",
    "guide": "https://www.west-dunbarton.gov.uk/benefits-and-grants/cost-of-living",
    "note": "The council lists £2.50 per eligible day. Contact its free school meals team to check how many days your award covers.",
    "breaks": {}
  },
  "west-lothian": {
    "apply": "https://www.westlothian.gov.uk/mealsandclothing",
    "guide": "https://www.westlothian.gov.uk/mealsandclothing",
    "note": "For P1 to P5 check your clothing grant. For P6 to S6 check your free meals award based on income. Update your bank details through the council form.",
    "breaks": {
      "Christmas 2026": {
        "when": "11 December 2026",
        "rates": [
          33,
          33
        ]
      },
      "February 2027": {
        "rates": [
          18,
          18
        ]
      },
      "Easter 2027": {
        "rates": [
          33,
          33
        ]
      }
    }
  }
};

export function schoolTotal(payment: HolidayPayment | undefined, primary: number, secondary: number) {
  if (!payment?.rates || ![primary, secondary].every(n => Number.isInteger(n) && n >= 0 && n <= 99) || primary + secondary === 0) return null;
  const [p, s] = payment.rates;
  return (Math.round(p * 100) * primary + Math.round(s * 100) * secondary) / 100;
}
