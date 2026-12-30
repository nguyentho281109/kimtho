(() => {
  const AVA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAA/wElEQVR42u29ebSd11UnuPc+5xvuvW/UYI2WJdmyZVse5HmKncQJCQkUSUgqkECgoNKpQEEKml69iqJXd3V1F6ubFIsqIA2hUgxhqEBCEZIAjhPbMZ4H2Zos2ZIs2bLkUXrjvfcbztm7/zjnG+57T4ltTc/kO+tavrq6wzf8zh5/e2+8ZvNPw6JbIgBQ/Of/CgL1/7l/rr3H/5PAwEcGXi2+rXhP/UsHPlJ9Rhbl8SyiRdCsZjUAalYDoGY1AGpWA6BmNasBULMaADWrAVCzGgA1q1kNgJrVAKhZDYCa1QCoWc1qANSsBkDNagDUrAZAzWpWA6BmNQBqVgOgZjUAalYDoGY1qwFQsxoANasBULMaADWrWQ2AmtUAqFkAiJjn5hM//aFOp2UtNwBq1htbxtjhkc4nP/2xc1Ysy/McERsANev1LqUo6SeXbrlw3brVW6+6NE0ypagBULPemP669bbrROT6G7dC0felAVCzXteyljud9m3vuAERb7r5mqXLxowx2ACoWa/r9hD1+8mFmzduuXwzM5+7btWWyzf3+wkSNQBq1uvQX4Rpkt1401Vaqzw3iHjjTVdlSUaEDYCa9b3QA0CIWqtb3369M4YA4Oa3XRO348YGatb30FxaK1JqcnJm6bLxm265GgC0VgBw1VVbxsdHp6ZmlFJaKyI6u169Wr3syuaGLRJvSylCImbp9/qzM7MCsGr18p/4qQ/e/u6bRYSIRCSMwpmZ7vPPHZmcmJ6enrXWaq201nSWrCJsurQOfNlZ6tIqInmeJ0nKwmNjIxddtPG2d1x/2zuuv3LrJa12LCKlmHHP+73kiSd233vPw/f/42NP7d537NgEAkRRGITBGUZSA6BFAaAgCJYtH7vo4o233nbdTTdfdeHmjeW1YOY5mJjzysFnDz94/+P33/fYrh1Pv/TSq0mSNgD6PgIQIuS5vfqaLZ/+hY/f/u6bS/fKWmstE5FSc60cEbGWmZkItdbl6488/OTvf+7PvvXN+xoAfd9JIGMsESxbvuSa6y674aatN99y9aYLN7yeK/Xss88//ujOu7/9wLbHd7149JU8N0GgGwB93wEIEUU4z/NePxGW0bHhizZvvPGmrTfctPX6G7eOjg47K9sd+tTUzEMPPvHQ/dsee3T7U7v3TRyfAoAojsIwJEI5s5mOBkCLaNQBIiIhINjM9pN+lpksz37gPW/766/9fvkmRPzgD33ym3f8YxgEOlCtVuy0mAgzn4UkmYZmLaJ9I+zoPgidTnt4hIwx27bteu7QkfPWr7HWKqWOHnl5+5N7li0fD7S2lkXYWtsEEps1dzFznhulaGpy5sH7HwcBk1sAeOD+xyeOT2ml8tww81nPzDcAWuQyCRDwO/c8DAhICAAPPrBNhBcPoaMB0GKXQ+1O/NCDT0xNzYRhkOdm22M7ozhaPBBqALTYraIwCl94/sVtj+0CgL179j+z99lWK2bmxQMgaR4n80CAgQfWnuDAPxWe1xt7EEKeZ3ff9YCIPPLQk93ZLhEuntPXsjh33on/Kmf7bWUEpPi/DPx18Clg3Y13eJM3dDyWOYyjB+57DBHv/c7DqEgWE6lVn6UhijJ4mV8HiOa+IgD4vd5zal+REg+C6LAAACLoXsUTfoe4DxTQKQKC5UX4rr/OVuIoPLD/+Z07nt73zMEwDNny4hl9qVYvu+Is/fTABfcCv3gAVloA3J8nvMYy78/v/tc3+R6vhvyxofsDEYEQkQgd4QuRsFruwB3A3CcAHPTwjRwPEeZZduzY5J6nnmHmRVXWo88KbmpXYA6McIGLKCwDH/Eqox5QPv0H7e65FP9DREApzwXrEqa0dQRFGBBEkEHEWZwijO4bBKEKZH8PUzrQ+htfuysIFNHi8nv0GRwE7AR9sf1qeClhhAuqgepVrwK8NsGBXMHpk0BY3OZCAhWSsRQxXrqgSKHjgN2f4jMVWNOCCMIejCKv7/BEAMJQiyyuslQAODNGdLVT/faFOVu39s/ufpUXEaWQQyLO7BAWRACWyooQmbebT5URjYCC3t4Sr6cKRQWASICAQKWMqmFdRESABVgEWcRnypABCAo5JIPJz+92PLIYHZ4zIIHcFZfiSQ03bgt7CGH9FhSZSfH7WADcpRZhRBQQQQRhrNul+Dp38+uXQFg6Tg5K5QEjkjd2qHzRIaq0fQWEWQStCDFbQAYWERZEBhDwcghhbm71dRzzogLQ6T8kRLd5gdwO9OK/uO7uzgBWmxiLzLe4/5zjyiAiKF5vIXrxVOgIdE9OuReG7pjdeZTmMRESISEqRHTMdkSaK4GImRWzRQBgBBRG55Gh/1ap5e/f6BF+fxjRWKom71eR91vq29e/DIVaQKnAAyIiDALCTg+AoAiLOOeYHTRFpNB9eGovNhYI8ughIiQkIlSERKSK54hI5eYAlCzL/CkIEmkBCyyA4DDkTaBCtMmiBcjrsIHOiBfj9BQNYojI/YdINTAVEBBwNqMAo4gIC7ODDggAgwADAXAREhKBSgrVyT3z+Dd1PVnTDjJXZTjrp/TDASrgK1KkUCtSqLQipYiIlFO0aZrluRlfMoYkbK1lMzMzI0YECIG9C1ccpThZBfI9j0cWqQo7/eKnrq3IY4WInBZQ7jmWJoXbkKX0ARFhFmZhQcvMIMhsmYDYgcYZSOhivIinPkxbWWnuCEkRKUJCIAAFgmyBjYgYEIiicMOGde98941ve/u1AKSIJidnfuWX/reJyQlFWoQJSZA9NhHesqLnDLvxWETfnPFJpJVSpIkUERE6RUDg5VApTAS85LHCzGwtW2a0jMYIk5AgF9YPLiBCTt6IduaPIFAR5PRID3QQR60gCOO41e60x8ZGVq5cvm79mgs2nbfxgnOHhlWSAFuIIpie7map0SpgyYlJ/HYCrJyFMrX0VjSiT7vuqsWT0QVsSRHlGac2U0orUkRAJESACORNUamJH1eDYNgay9bYHEmCkMCKICMgejPodGxnrOKIhe2ste71sltvu/Ezv/wTvR5EURhFYRTqIAJEMDmkKUxPWUJkliCg48cnTW61DnLDSNYdcpEIKa2st64NdGaOvB49JLIGzt+0dsXKJQCkSJc2aeXLoLOene1jWYTZMltrDaB97dXJfc88h0gA/k6UnGWRQfNnoVhv/ZTrYcjBVBvOiZSXZggCCcP4kvGVq8YmJwERmCHLOcmcIHQemvM4hRROTcxYC1GgTJWerw5MCiPoex3PItV1p0+FIaLUjIgitYWoSHW76Sc++d7b33vl60mq1gW5taACuONrT/zq//zbnaHQWqyZESXtvHSO37wKq5KlNSVchBqQiOI4yjLJM0vKiVXnSM69nIgwcXwKAZ2yRsZCew0kPRoV9rqsoEIRoFJKa80saY9pfsM2mes++ScC1nJnhKanuoU14h6MgoLoMkxS2C1vetPiXEJGPR3qlXIcx048CoqAVEGgOfedYeL4lHcY3NGWTCEXEfVRC1zEUubsG9EC9VwSiNaq1YoQAaiWB8N522xeUpVFRCRJsiL5IQiVpz0AmcIHnwfLBTPtc6RN8SKWdB8YyMkDLFkyNjRMee6Tm2kCluclUhAsw8TxaaVUYQhWQQEXPEcf0HKyGBdWrpVOkxOg/ETXXf7pSKDq5ggorTqdFiJqrdwNEAG2hVs75xYjAACzRCG22hqpsEXK7AEiCgpUzo3XQsgycDcX4g/hwn8pgpI46Ma7JIXErfi+ex89sO9QmrDWETD+yIffsfa85VnKFVMDAQHzHKYmZ5TSPp5dHjCAp4MiAhL4RIzUbTAXwawd2Rv2EsoY6+kTE6cvkDiQE62HywREaWLm2Zkk7YurBldKxa1g4WMREJZWCw8fnNj55MFjx449/MBTcStiLu6Sz7IiAro+FuKkiODc3YwD+JxLIsQq+V+YQoJAJe9LHENDOAjDJ7bt2i5BFLW0ilpx+0MffZf/6pocJaI0sdMzXaVIwNZ/UMoEvrMWsTK9ygiC1KocYZ4EqlEiFxJFRZ6//s2nA0mnLxdW2CJzjUUBBlL4H/7dnygKtAqjMEoTuPVdl37yM7f1CzzVZRCztNt4x9d2/MF/+fvpqekk6yvNURTmeVaGmBCQABgQkUQEPV4ZBwgZ6LWTSF0JDBCUqsRLIeYAK1gUxq6wtOIoClph0AJQq1YvH1syYoxPGpfnTwr7/aQ321ekjNia6ikJ00BAjOzCoC7lX3fR0AXD0Plp6FgitUPHE+kyKT7iYvZQT729RVRYLTklUt438c62TBybCYIo0CaOJOlxux0BgrDPklayRySK8LkDk3/0ubuEZWS03TIqzdLcJGVgmNFZQkIIwG7PsXgeqc+bCThZIlAjo1ZXX6DIxC3EByr4JxXDGYrwlGJrZGS0E8c6z7hOgRYBIpiZ7iX9lIjAQM2NQ0IEJAYAYIJaVLHy4N0psEvOiD92HHBKBjTsgNT3MXopIyIliw1ObdDpDBjRRV5LBITBc6wkCFAr1Jq0Jq1h6fIhWJBWzKIDfPzB/f1e2uqoJMmstQWvSsosCSGJ36OedON2LogIsYhXPThQvl4ou8rIgUrUeBIJYJE4x3kFCQIMCJbtkqUjgYYsFaQK/SJCBNNTM2mWIdV1U5VVI0BAqlErCzdARIDEocBJPJF54qPMPQ+oseLzPu3sFSGSCHvOi5xKRXbaCWUiQo47iMIgKEIiAmJFlAiLMDMgDo+2oeCPDUgARLbw3KHXkJCLRGrhdxEiu/y4k/4M4nWIMIOIuKtGLAziRTh6dumA6+f5FQVV3hFGSGqxmcL4rec8i1/i8SWjSPOYAAKIMDk5Y43VEUqluwiJkAEJEKgwcr0fVgOQTwKKCCALC6PPIcMAk7aAUZGF9oamW+5kmQUYgApKzACVczFLIClMWi6So+Q2rkOOeFXASunh4bjSHnVCIqDJYPL4LBH41HVBqEEf0iu5HEDlhREh7/UzMFcMEGQRGshzlQz5SiS5Te/5hMV5VCn5QSEkgDA2PlwFlAXK/BYiTB6fYmH09Xeeg89IRD5l7N6MBdFOahJEhNldK2YBxuI4CuAPsPcrGeSPnoWZBQWYCcgLbfRiqQgfvCXc+GpnSrkzCqKPS5ZqTe2hiHkBFYYIxkK/l+FgwsipLUAvNgDUPNUnzFaEBRnEirCIZSHHE6ybD0WGDsBHCLzRwCIgXuGCp7MOlol4QwdHx4eFFzRlYWJiCgrsFNFDIlIiKFKSMLHGdXQo5IqDwMxkxTICl5zoQWIkVcfmRZewsCCjWGbrhD+AZUGvy06dGXS6GYlSCiIhKchh4qQDCIMAMwcxRXHAtiQiVswdJMhTm6V53Tcr8+JUmL2uxakAsBURBhBFCFqYrTEGmVgsMyIMWOlYCDGFhN6TK2Uns4iwtWwBmL1HjCQll8crsCAIRkeGrfVCraLJC1oLkxPT1fs9oZGUI+YiFVJEaaX8r4qAT/2DtcayYbQsSsB6geqdq5IWQEopQmIWEECFRGiZrTWCbBkRENmyc8oQWBi8dX1qnLLTTyjzxQeemIFCXIFIBJiZlaYwCnghHqdrIZhlBhA8H7EwQAlAFICAUiQi/V4GiJ12FISBZZv0016vrxRGUZibDBgRkMU6c7oSY0SWJc0sESKWRRVegCGJ1lrYupcqCVRIR2ZutcLhkY7r0VN33pAwz2FycpoUeg8KEYEIfY9MJ/y01sbYXj/TSrVarSAMRCTpJUm/H4Q6ClvG5FYMW8ICQBXNAUkrnaaZtWZoaCgIwjRNer2+1hSGsTFZVY4EgiDIUtVjeuqdLHYVVigwGfTOS4ceGEQHKghUwTGfiz7jAEQIXPIqCElQUAR0oJJ+HoTBu9571Q03b1mzbkW71TLWTk3OHtj33LfueGTPrn1RK0JjGBHFmaNcSh8RWbpkbOWq5cLi9rQ7LGZGkqmp6aNHXyLlAgzi3bEaRYVZ2p1Wu9PiwYMXAEJMEzM73SUicEEgn3JVjrKCiErpXq+/bOmyG2+6/vLLLz1nxYo4brPw1MTEnj1777773sOHn2+1WsZmFq3XyDXxqZRO+v1Nmza///3v27TpwjCIZ7szB/bvu+Obd+57Zm/cisFkALkUxgOiczIEXaLQJeNODkNnsi6scH1L8xPYie0gVFqrakfUVRhClhmTGwKwULoySECAQEp1Z/sXXnTev/rMBy678jwQyHOnb2DtuUuu2Lru/T9y8+/9l7/56lfujFqhMYKMKFYKr11r3Z3tb7n8ov/zP366OwslEwkArIWhIbj/vqd+9X/5j1GsjbVM7OPcVeEssuXhkU4ch9ZKaRW5fAdp7Hb73W6PCLnMsxASkEuhElK/n77r9nd+7Cc/smrlEhYwOTADIqxZtezyKzb9wHtu/9M/+cs7v3VnHMcGc8tWpAxhoFKq309+4N0/+HOf/lTc0lkGIrCSll1y8Ybbb3/n5z//hX+44xtxHGW5pwC7xC8iVpa4VFTaRZ4LK7PNg0k+J06thJFWmnhBagdClhprLZT+NhKCIJDSama6f/OtW3/l33203Qmnp9j7s4UfZC0Hofr0Zz707P7Du3fuC6PQGIOCpRGtSAdB1OumaSqWiwCjuNQbZxkODQ1FUUwoigDZZTbQkVmdHGKW0bGRIIA8F6RBCaRgdrabJCkRuTRfYeoSghCpJEk/8dM/8WM/9v4khelp47n44PFnexKG7X/9iz89Nj7+11/+ctyKc5M7IQQgiJTn+Yb15/9Pn/pXgGpqypSkhl6fA63+9S98amZ29v7773UYEmFiFmRBER/4RjkVNQhnrr1LKXLm0F9YJAy11ig890OOhp6ludM/UGUuSAe6102vvf7SX/33Hw+CcHaGlSKqkSVcptZkrDT88AffAUBKBUopIqXcQykipZVm65IfgGUZowAKMmMYhVEUeda2q8eo6N1uN8v4+AipQWKqlFHE2TzLqyhi8TGnuT7y0Q9/7OPvn562Wcak1ODBk1LKGp6eth/7+I+84523p0kehrFWgVaBUkGgQ2v4mmuu67RVkhqlVflZpZQxnOfyL376Z5YuWSYsijShKiglleNfxE5P6rZSlec8848iURpGAdFCEXYBAEhTY62thTmQkLLUrFy17N/8248CUJYJEVo7zwoXIMK0D5dsuWD5OUvZCpEmdzVREWpFWikNQsILpyR94Q4qRIWOeuJp/1imycaXjC7owBPC5MS0MQbKGkkBACBS/X5yxZWX//jHPjg1aV0AiC3PdYnEy6t+nz/28R9bu2YdG9A6JBUoCoi0UsHyZcvLOO3gWVOa8OrV47fd9o40zZUK0EnNMhtTZbZdYOjN38QzV6lfb4GCtXCOiMStEAlYFkA4IKRJzrYqDXWetzHyLz71z5avaCcJI0IQYWeI5uSsnX9vLIyOt1evOYctFBRsL4eIlLu4LAsTSay1IKTIlYDVipAKRhgRjY+Pigx8sMxZTExMydwWEAjCQRB8/Cd+HMnfAxXQ0JAKAprfMhMR81zGxuIPfOgDwhDoUJNWpBUpQpVm2YmccUQwRq655tooaiGiq18rPf86R/Qkbyud2WZeA91SoMhWxXFAOFcL+P4WAEmSlckvACGiXje59vqLb3775pkpIcQ4xkP7X7v3zqelxmUtNz1bCQJYsnTMGZ5EHkGklCKlkJTSvtS++KB7IEKa5MJCigrjBSvhgwAAWqvRsRFrqw+WX8IMkxPTPigsDMAATITdbv/a666++OL1va4FwDimY69M3v3tx1966VgUErPM3eJE3S5fc93WCzZtMrnVOnRCMQyjHdt3mByQyFp2YccqII6YZbh27brly5dbY1VdeUEZizgF95TOnPSZw3SqlcXHcUh0gjZg7i6K1Nu7EOH7P3SLC8OEMT67/9XP/vsvfe6zf7tn5+E4hnn9tgURWq0Ykbzy8oVdikghqTAMcb4CFUGEXq8vAkSqKn3EqrbENTAcGR1ihrk9exDZwtTkNKFPIxe3VpDk1ltvARRhjmPavWvff/g//t8vfP6Ln/313z1w4IUoovn9wpmlFdMtb7uZGbXSSmkAbLfbzzz9zFe+/PVOh9ptFYYUBFS/wNby8HBrxYqVzIz+FCoaCQKcki5DdMbNnrKytBITUStcEN7OL0v6OXMRt0bs95ONm9ZcdsWGXteP0PqLP7yr2+23h+KpiS7OiQaXPpET4FR2RHC17QRAnU7bwXeOCkOE2ZmedQ2dECoyWlGEzSxxHA0Nta2dq8IIMc9hamoaCNkn/liA0yxZumzphZsvSvuotEqS/I//6M8nJydGx4ZmZ2e+/KWv5bmdv5cQMUngiisvX758uWVxAlQA4lbr61/72m/95ueffHL3C4dffOWV40QoNTqA1jA+Pu5OoWIcoEBd1CKczA09O53qcYCQIHErhFomcs7dSPpZmV8GhCzLr7vxkjiWieN2eETv3nHkqV2HRoY7/Z7Vga6UCNTymgwmZ98CgcjVqLu6WAAzOjqsCFiEXIVQ7RimpmZrpW1l+wQvh8RKZ6jTarWshXqvHwegJMlnZmaJQHxCjQEgSdNz1507Mhx3u2mnE+zaefDw4ec77eEk6cdx/Oz+gw8/uP3Wt1/VnbVIVCvuwTy3S5Z2LrvisnvuusdNEHPNPeI43vb4tu1P7ojCKIqiX/6VX1q5anmes6fqA8Rxq+r8WaOtuLM4+WQGnQnnvdy5NY6p3wkCIBDH4Xc5xKSf+rSHCFsbBGrzpRvCNg2NBFGMD923K08zd6mjSNe6OdXtdEiTrPCTycUhy4jO0mVjJ5LmUxMzKHMLfLA4fmYeHu6EkZ6rdESQoNfr97o9BGRmtuxCOCZLLzh/49KlNDwcjY3T84ef7/e6lo21JjcZktx7z/39vp3fhgwB2cI111wdhRGKF6JOzLTbrSiKlKLJicm9e58OQ5jv0AGcrlt82iPRLjdQ0LJkgLZVMBPiViACdd1Tui7M0O9nVYU8W63p//utL9377Y1XXXvxhvPX7nxyfxAqaw0RtNuRT7MJ1Il3Jod+LyUqstZCPpMNqJVavmIJ88CveyqtS4UOcMFqXY4QhXlkZDjQkGdcJmK9Y4XQnekm/QRQxFpxpdliwjh88MEHpmcmli455/wLztvz1G4Ba0xKqAElDOLnDj23Z9f+rVdf1O1aqpUKIWKayoYN69adt+7QwYNaK1s0G2dmdCYbyOz09EA4iiHp9xHnl54t4O8uLkLZQO+6egupGinPy0DCOA7lBGFoEEiTrCxSdcbQkSOvHHz2yB3feGh8fJQZtQ6ssToIO8MtyzCnvg8Rs0y6s31S5BlALhNFJABRHK1YudTaKg4klf8MkxPTztoo44sV+w+RBUZHh+dTyUQEFUxNz2ZZTqpk9FhjDREeOLB/91O7EUHroNVqBVGYZanWDAiKlLH2/vsfvGLrRSW9WipTmjsddeXWK/bvPxCGgRVvoIuIoGP8SG5MTeKjMTA9PY3og++D7umpgM9pcuNrxF0pNq5n85XkJyzbxRHGrfAEuhhLCcQVp8dqTUMjcdwOev2+ZSPCxpq4FQyNtNjM40MSJP20202UooKP7g1pZhkbG162fMzk80OImCR2amqGFHkWW/1SF7z7kbHh+f1AnAE+NTltbA7gj9k9LOcqoKHhVmeoHcWBgDUmM5wZmxmTZSbVAe3evfu5Qy+FIc3nsGYZbLn8suHhYcsyYM+AMDAIK6XqQitJ7cTkcSR08hsGg/0yP/Z/dt34yjcv6XJQC6BAjfpUqxInoigKmEHmhUQBwDKkSQboKFLsdzNbk/vwtHNwTG6GR1vtduR4OVKL6BDC7Ey/33cqDHwYDZFIWSMrVy8fGo6MKUgnRdEFEXRne7OzPaVISqkEJfXPMTNodNRTyeoRIBAggMmJKeucR+Giu5HrMGKyPMvyNDeZsbmxuTGpsbnDEIudnZ156MGHA10xAEoeQJ7xyhVLLrjg/DzPFbng+ACG2u12mUvRCmempycmjiul2Hdagppul8ECoLMsgeo9lKHqj0y1sElVQY715ohaUxifSAIBMyT91M0J9Q921CorYpmtA5Ux+ZKlw1GMc4K5IkDKNVjJiXwHMe+METHz+o1rgnlWp0uFTk7O9nt9Iqyq/gaLaInU8MjwgmNPWGBycrriJnv8WBbLbNzDcm5tbjkzNjcmMzYzNstNojU99tjjx471dKDmcC1ERCm44sornA52uf3qXhKOjI0W9p8oDa+8+vLMzDQRiMvCCnt35NRpm1PihXl1jXUr2dF/pXB8/KOWivS5JFRKR2HgKaGD34yAbCBNMsfwcsKH3Z1wTwraubF22TljSlW7tuxUhgiTx2eNsVQVMSABAkCgg/M3nct2wDRwVDdFcPy1iSzLByKEUqlfYAi06nRabAdiKSUbZGpq2lUVOX5qcfTuyC1bw9ZYm1tjCvGTG5OZPEOSl1968YltT0aRI1hCPb6cprDpwk1jY+Ns2fdaAkJBZgl0uGR8qfEyWBTBc889l6aJT1mXpR31lmgn/aBTIHy81YNSKTGqBeuU6+rlH6iKgB4BkgBorcJIMy8QAQCEPJc0ywCd/bzAo4jzyvJzxqHeLK74HkSYODZdlDk6qUhIxFbGl4yuW78qy8C7xLUPIsLxY1NsXSlVeWpljwgSgCAMO0Mdx+AZTKKhMTAzNeMmmAqU6YzSFbBWrGVr2Ro21hpjjeHcWGNsnttMUB584KE0kTkBbgTMc166dPj888/PjSWlEZUjVrLlTqezZMkSayrz8cCBZwT8pRPhGpb98TCcrDiiU2Av+47t4KyLKuVIRR+7ooUglQuL/wCDQAfhAnxWJ8tyY5IkcyqssKO97ClKOzwpdvmKMTs/pQAAAMePTZWdeKloD5LnvP78NUuWtkwu8x1AAZg4Pl0VFJZ2XVFZIQJRFMataP7gJSLKUtvtdsnbT/XQOpdxRRZTqjPmnG1uObOcG5MFmg4c2Ld/38E4Jpn7A0IEl1x6CSIpLC8ksbXLly8fGRly1DalaHY2P3jwgNZk2UjhgriUHAxQa/isGdFVb16slfg51qZPWWqltFKOOOF72vlkMjlmJ0ZREGiSiqhYPpgQsiRPkxRQ2G/gghdci1szcxwHS5aOWFPF6MVXsoMxMHF8hhRB0aHRN9UD3HL5BS5SDDXZ7iOWpmjLUtF/iKDqDQ0AcRxFYchc1Zg4+UII/X6/10uIVGV/z/UO/el4B42tZeP+tNaw2CTtP/TQg+iY4FKvZoEsg/MvOH90ZJQFSnKBZT733HVhiNZaEdEajxx54eWXj2qtubDly4McnAF8VrPx9QiPbwGHTtooRUp7uGiltKZAKa1VoJQu4KUQMQwDHagFjWgi6HX7ST9FlLrIEbFFhRADgLWmM9QaGetYMw/ihFkK01Nd7ShXXn0qZhkdG968ZUOWLSC0iCjLYXJi2nnFleQqWR1IItJqtYIgGEz0uh+FXq+fppnPgUOtgLQqGvNmkSuSZo+enK1hJ4QC2r5j+2uvzQSDpjQi5rldunR03XnnWsNK6UKi08aN5xfw5CCAvXt39/pdQCj8D65l5Qof/qQ9eToJ08eXpA/YFmUTU9KkNCmtdRiGURBGOggdehyeiDSRAqAgCpTWzFXrjFLcE8HUZLefJALAJWFBRABcWZC7stbwyGin1Yqtlap4FIAFkDDpZ7MzfaV02VhYKZVn9oKLzluxciTPuB6yk4KG1uul01M9rTVgrYNscYJIBICtVqy0T57XG5G4EIDJDSnf9hGq7n1Y6/7hS1MKD99aa60YZxgh4auvvrJj+44oxDkDLl2WdNOmCwFQkSbSIjI8PLJ+/fo89+5LnsPOXdsRkdkW9mJRq+QKZE6RG3ZSXlgtM1HoL/DNe4mUJh0EIVvo9/L+bJ4lllCHQaQoUBQ4EYVAcRQpwgVz8UTw6isTWZr7Qi0fBhJ2hcve4RJr7fBIJwyBa4ET35IAoTvbT3qZUsp7gr69PF1z/aWE1Ucq/pAIEcxMd3u9RGvtutMppangJTq/EgTjVkuryhCtCBsAszM9tkKoEIjQn+ncGJj/lD8jr8istd5BMwDy6KOPZJmPbNXCY2gMbNi4vhW3HYZMbtesWbt02dI8Y1ep8vLLx/YfeCYIAqcZnetaNNquKcSTdsdOIhfmo/pSK6509oVjHGtElfTy9RvWbrxgbRQG01P9gwdenJnuDw1FiN4SssBxKyQF1s71OJwrdPTwq5aNiKoMZz8IxxcAAwIzDw23fFvLwSZfpGBmpp9nRiklbF0+NTd21Zrll16+IUkF56UtXehoamI2Tw0pRWLT1KZZFoZKKeU7FRAB2FY7xvk/CoAE3W5PAJw0zliyLCcirQMWi2iKUQdQdYsBYAZCYjbMyrKxNguC1v79+w4fPnruutVZaqFihWOeyzkrzlm+fPnLL78cBFpYLrpocxhhN7cAEoZq9+4dkxPHolaYZ3aO41UUlZe57rNRF1Zvulrr3+5lj9NQIPhzn/nYD33gls5QiADGwmuvTH7xC3c++J2dQ0MtQCKlEW0cRzQnG+ALyzHP4LmDLzriGNevAgCW1puIiMRxVLaRKb/KVaHOTveslSjQVgRAFFG/n11345bhkWB2xuW9fX1L2RmFEI4fn2aWKNJpmmzYuK7VCZ/ec2BmZjaKwiiMnCBpxbGvPaq3WRUQgd5sH4FIKWZZsmTJ6taKffufnp6ZURoUkeUiKCC1MjlfeFmJoiCQbnfmySe2bdy4Ou0PtP6w1rbbeu25a1968SVEilvtzZs329zHca2Bxx9/2G2tmt8qZZn2Kew1dXLZ+HLyY+mHEfpOyt3s5//Nxz/xL98xcUy6s663Ei5bPvaZ//UjE6/NHtz/UqsdKdKIHMUBEczpRiUCStHkZPLcoaNKo3NEuQIQMjIVZpAIK61wgSsiiNDrpr57gavws7xk6egNb9tSRlmyLA8CPZ/I4WhouTE/+EPvfNttW/Y988qzzz77zb+79+iRl4IwAsijODrR7MB+PyFCpVSSZO/74fd8+CPv27lz31NPbf/2Xd/af+BpQuIi/8pFOZwgsFgUsmwVGWZjbE6Kntz+xHvf+4NEND/jtu68c7c99kRuzOrVa9asWZ1mLABhoI4efWXv00+FYWA4d16egEvGFd0a3LAs4JMH0ckZ0dWfVIYQldZJkl925eYP/fN3HHvVikgZ/On1TBjCe374RhFyvhgixa1ogTCMcBjBwf1HXnn5uFJorbMEbZkOKwKr5cZiOEF7xTTNoeigQEonSXbrO69edk4nz1gp6vezZ585onWVA3FfMjPdJSRjeNmypedfuGF6RlatOue977th6bIlxvoaozAKYB5JwqE/STNEEoF2u33ZZZcbg5s2XfizP/ORzRddmqaZM66lbEYlIMD1lJl1kUZrVKBeeOH5gwcPBRFxzfIFRGth1eqVrXbL5PbSyy6NYnLyJgzh8W2PTE1PkCIuIveuU0TtcjkHTE6FEX2yJHnXbEW8G++qzQ2/+z03hqErEsU6PzxLYd36FcMjHRAfSGx3IgAYCLKLMwjgsYf3pFnK4CMlMhhHrbeJ6fdTLnj3VU7Uf5XnpCqtkn563obV73j31qTHAhBGsP/pwxMTs0EIJZEIBdlAv5fqQKVJevmVm5ct65jcssihg1PPHnguDEOH10DrOTnUkoVjc6uUStPs/As2btiwNulba+yhQ91tTzzWiuPaEMMCcn4zWGErbJxjb9mAcJL2t+94UtPATyCgyWV8fHyoM9SK4y1btuSZ84RVr2cffuQBpZW13nsX9owA8aXAp5JgRqegzsI/QRREQLEy1GlfdPGGLAcinG+iKk2BCgp/DZcuH5kXBZYgoGOvJY88uDMIyBoXHbFsq+xpkdsWZosiUxNTPg8/L6Dc6cQubZT2szDUP/5TPxDFgbWAiMzw0D/uHB5uDUySRBCAPMuTXtJux+98140mFxCJIjz47HOTE1NaOeVZ407MsxBdvsvk5vZ3vV1rtNa222rPnt0vvfRiGIRV49QqzVGWbziHzLrzNTZXRE/t3jnbNWrQ3mfmTiccHh5ev2H9ypXjWW5FJI7pmWeeOXRofxgE1l009hcNqnyG21inJh12augcFc0fkVlandbI6BCbeZWmDFrD8Vdn0sToQItIGAUbzl/p20jUCnHabfzHu584cvglrdFYY92FkCp7WjyxzBYJXn75WL9nqRYOcG1SskQ2bT531ZqlM9Ozo+Odn/35D2w4f0XSZwGIY9q768je3QdHRn1vDf/rLIiw/vy17U7rxz7xw2vWLktTTzjc9uh2ZuuiuuxpHHMFnnu+es2KLM/e84O3b716S69nCYkZ7r7n2/M6j9b4YlV2r8z0WWutDtTRF488/9zzQUiWuSakBQnOWbn8iq1XFI0nAQDuu/+ePPcMqsqILkJopaw/VUzUk2zvMsjvFz+q2AkLWWAKqSDCw/ftnZnt6VBNTXRvuu2SdRuWJimXgxFERAf42qvJV79ylwoxM5lrk2OdYBdbtOkiYLZoDRutw5defOWVl4+vXbc8LTs1+1QajI51fu5XPvLi0dfWrj1nZDzuddmxVI2Rv/vqvcbmc7j8RJQmcsvbr77mhi3DI3GvbwEgDOnoCxNPPrkzjAJjjVLKsrW+o8IgAZIoSeT6m66+4MINq9asyDMWkbiln3760OOPP9pqtXKTFkF0cVMwiz5oIMgswEJWrCoUGQvnWf+p3Ts3X7yxHjFAxCyVq67eOjwynCYCgGFIR4689uT2x4MoNCZhtizGmVNVGrGUdacIQCcpgWo9aYtdoBRNz3RfPPpqEMztC+l4olddf8GWy9ePjrVve/dlP/4zb6/dBV8D1W7Tn//x3x9+/kWlwZrch8Jq7J/Cq/czoBBhamp6x/anwwDmBG0RIc9leLS95fJ17U7c7zESWsNDQ3TnPzyyd88BUtLv9+ewCt3zdjvOEnYdFOII7/zm3RPHJ5DQ6VM3Rm7hiyKitV6zdkWeW6ccieDLX/lSP+mjS73BAAO83rKttIcqxgFbpWjP3qeSPlNtqiYiWivLz1keRZH7TBjigw/dOzU9QYSlwK4UpNdbcGpZ8CflxheTAt21KDIswiY3377jwRtu3MRWaKCbN2apXHnN+i1Xrk8T0xnSJgeT+0aKImCtXbJUf+NvHv/6V+9udYI8S7zsYePYWO5auDEB7FsgkLG5UnL3nfe/5703lYXi9fyCzbmXgaOSWWOHR/T2bYf+5q/+IYyCbrf7ysvHFK4XERws67GGEdEY2+7ovXtf+Nadd8WtwJgUAMSyiDn8/GFrKgu6XsPMImnKiJgbMz4e3vEP9z700H3tdpxmfaiCEQPcLhHPXa6cA7Yi1to8ClpHjh5+8cWX16xZlWW2HnG1xgUYRSl1/Fj3gQe/EwTamozFihjLlexxCUTftA9O2fhwOmn9BdWIa2ERtta02tFddz70rTu2L12mjbE1RjcgQr/HJpcg0P0eG8PujlvLgLBkqb7z77f/7m/9mQ7QmMwU6HESSGqOmHdOmS0bY/IgVHv2PPP1v/3O6Djlxs4d14OIhAJgrB0Z1fuePvq5//zFPE+tzSxnO7fvESiIOwNkEjSWw0j3+9kf/P4f9fs9EetIqLnJlMY9e/a89OJEGClrGebXxgMYY8bGwl27nv1vf/j5INDWmqrx6oLj8eodWis7j4Gw1509cGCfDuaV7CA6sR3H+NAjD7z00lGlyPjU7GAOdX61yqlYasnI+W/ObpZqkHo1arbIGiIhPfrQrhUrV128ZTUz5jlXp47lKG+/15SizhAZw3/2x3d+/nf+CtCy2DzPrM0N57Y0oksDelAOu4hcoPXO7XtXrVx7yZbVeY7WFNFXdnNWIQppqEMPP/TUf/7sf5udniGNuclJ4ZEXjq5Zc+7mi1ckfbEuOCDCLCAy1FFJkv6n3/jcjh27ojjM86z0a4hwZnpmamrq5luuI6QsN1D08XNbSWs9PKy2bdv9nz77GzPdKSTITWbZsHVzF6vUsFQNqX0szQ8D9R0gtFKaWdqtoau3Xp3XOt2UKpMU9XvpF//0C93uNHNuTGpMZm1ubV76YlJEg07tAHq1dHTjmxM/5aQTqBj0BelcQCllmf/xnicmj/XOW79q2fJ2FPkGO45xFmiMQmzFFEXUnU0f+M6O3/7N//7tOx4IQmI2ucmMNdbmXJdAVS5MBka7I7qCeRZ+8L5taQrrN6weHY3jmKKQwpCimAjxhcMv/cUXv/Gnf/SVLEtIoTGZw6Vl8/ij24Ogdd6GtcNDOgwpjCiKSCvas+fAb372d3bu3N5qR1meMhsWa8WKsGUTBPrZZw8+/9zRCzZtXLZsOAxJBxQGFMcUBDQ1NfXlL3/1D/7g8/1+lxTkJuW6QAWukeZr02X9OHFFRRsIlzRUpKzla6+5JdBBPeiAAJal01b3fOfee++7MwhVliWOXm1tXjgfDGClLBg4tVOtN5377jdfg1Ekwlz/IkJFSmvSbtMEKlRK9/vZsmVLr71hy5VXbT533arh0aFAa8ucJtnU5MzRIy8/vefQjiefOfz8i0QShjo3mbXGCR6u/C9nEJRDC1zWxA3sVZ4iQlrpQKFK+tmq1Ssvveyi89avHRkZYZZjrx3b98yze/ccmJ2ZbXciqWY/OyVAzJwl2fqN511+xSUrV61UpCaOH9+z95mdO3ZmWRpGgTE5n6DHZb+fjI8vvfbaqy+66KLh4VG2dmJy4sCB/du373jx5aNxFIhYV4Bh2TjGj2UnHq0Td+zad/omrq7/lVYqCHSkdRgGcRi0Qh0TBb/8S7+6YcN5SWoJqzA2KUyT5P/+9V97+ZUjIibN+plJcpM4or7zYcW59MUg0VMLoHedHB2R3BhvR7QqOYekPJUsCEJmSBOjSLXbrVY71loJS5abpJ8kScrCQaCCgCxbY3LPynPEPB/+MZbZB0qqJrdQyDIqf879tNbaGs4yA0XrcBEhRVEcEKG1lsugde1MiChNsyzLfISYGRGjOAAQa43zhqouM46Z735da7aSpqljGomItRaAgzAgRdZkxnHE2LLLTFnrIzTeiHadfRFQEBxJVSnUWgVKh4EOAx2HQRwFrSwzn/jJT739tptnZ01Z+2yZR4b1X/+Pr/7VV/4kioMk7WZ5kpskd1rM7UMfx69yPqfWCzsZF8zbfIAurCUs3nGtZuYKK1JxOyBEY9Op6bTqb0EYtxQLMds0y1jYshFmZmMLimcRuihJCFDNwHDmIAGwcWYnOVoWGyIVtTTWalRZODeZd2hd2+cBBr2jxFHcDkozloVzk1bRS38PiqK9otl5zrkiFcVBMXoQNRAIGzZ5ZgubyfhEHks52gALK6DUYUQESK71DLrJ4gV91lnKR48eHgw3SBSqI0ePfeuubwShzvLUeJltazwyLpJocjpG+55MIFFAqOgYCwSWQYSFyFnITjYrYrKkyZpi6nHRI4JFLEjJlPP5GrfRCzPT71Tr3uOaQBXeHLLrus0sRI6VRWIRiVghIZpSzGNFf/GdqaUeBcUBXkE1cKLgm3rsMrvKTu/GlERpQDRF2xipZuUUJYXlibjgNfhMeL2vOXryLZb1KoSafBELOWnnhOjRoy9keTVUikV0gF/92788dvyVKA6c3WNsbjm3bFhMKeekInAupnlhAm5YqaCgEIEwILhAjQgLKmQWImbrdE01OanaQiWLvYziW9eOQGwRPPUdxnkwbFkNQGGXAiViQQJitFRubz/6Uir1768m1Kam1KeF1YJ71cQMy4VjVhe+9TrXom1D6SWzhzwP5Lpqc8uqCaxFB3tXKegApBRq5dphgS+otSYdHR1TBK6VAzO323r7k7vuf/CuKAqzrG9tbmzGbFzS0JtZXAxIkNMjgU7R94gw+6FvjjHu5+ASiy/y4WruVqlZROq1m+VGESv+jlV0UalzHxB9ANP1XPaBAUYgN0mey/EprlyxYt95tMKcEap+jBjWQzJcGCgAXkzW+BpVKberzy4mVcyBYEXBqPX6wWpQQVn1UXZfdG09gRQpqnV0tNYMDY/84Hv/GfuqeFEKe730S3/1h9bmAmBsXnNaTc1plXKnno4uGifb3kVc23N3D8WK2y4gKOhmMSEie7p0EeoYzBnUKu+qKrwyY1pNgpd69xcpf9GFQ71WQIYSpziokARqGKq9VGsFIVD/hBck4Mk6NcJzMQoQ5zTKKmYI1E6tkppSH/Fa1FEgkuv7WUpoAHCt7AkJlXJCSCnV7XY//OGfWr36nNlZoxQZa0eGgz//71/a/+xTrXYrzfrWue6F8vKh5+qq8mnq43MK2rsUGHLX1vFI2XNdXWt3QEQuHbf6ULc5wddCJrGXE9UrUEbfpZyIWhnxjCUPwxWL1OfVFnZ3OX622I084Ay4/H1NAlUEUKiLLSneWY3BLIeO1aqtBGqTx6vRduSJ/USaiLQO8zxPkkSTBsQojOJW22k0hyEg0jqcnZ25+aZ3vvPt7+x2DRFZy512sH3nU9/4h7+K4jjNE2Pz3OamcD5sWcU72FlwMUqgAQx5i6Nopu/E0MBUWSy3rdTyljI4/cP7t+VNnGv9lZLDD1wvWvajn/WFONAaf0DclLCo20ADd76eHS5QW+U7S6j5cchuCpU4Jxxr4xALa0jKIKHyEoh8za7WQZIkG9dfeNMNt46PLZ2emdq+48kDzz7TbnXKMJvSQa/X3XTBJT/58Z/Jcz9oR2ucmen90Z/8dm5SpcjHe9jZzjnX0vhF6dzp0l+n0AYq74QTDaVz5m4qSmmRyJym2LUKiyq9JnOUzol+sZrxh3V9iAMT5Cv4lGio8nj1ZooDhpHUCO/AMic9Wx6hz8EiVPktqZt5DlW1Nvs+TaF1mKbp+97zoz/7U58aGoqZARB+9AM//hdf+rNvfuvr7bgjIErp2dmZNavP+/SnfikM4zS1iChso1bwX//w84ee39dqt7Ks77t8eAPIDma+yp0Jpw1Ap/TLa/rF39RKmRRSfEH8DNyfituwIHlk0I3znnptXqQfdowDEggqaMrAL5ZGtNS6jUsxJ7tmNTMMGtHlL1dM5QJAlYL1k2G4GBIPiIBa6aTfv+Wm23/x5z7TT2RyOnc/prX+6D//iYMHDzz//KFAB7MzMxduuviTn/yFsdHxNDVIZI0dHQ2+9o2v33XP11utVpb2i4SXI20a9u30Bq2f09nE8LTMC/MzqWrKAb/rTI95PX2qIpl5N2zAexqUHKXxgQNaTwYdrgpAPIfQNNDYYyBly4O9G2XwBKt3esunnGcIQFizrgonVATCMPrgj3zMWMlzo5RyCMtzE0fB1q3XP/303pFzRm992+0/9P4P6jBME6MU5caODAePPLrti3/xuSgKc5O4qI+xmY/ds7VF/6TBcYunE0Cn6XtlDuNMBqvJ5gmtUyj/5rrNMA9AC//6XH7FXPF4ghNcANB+cDT56du1wfOuLZS1ZsWKc1etXJulQEjlFyhSScLXX3vzuWvOO2fFqhXLx5JEsswSkTF2eCjY+/S+3/m9/0vEWpDcZJZzw7lL+1ifcrdcZPpOOXfsNBrRb/AGv274zaHLLPDiYnxPERoosk6+eRaVFRXCEoWh0rrqIFl8hWUYGh7esuXiLIfZrgvfozF2eDh4Zv+B3/itX+v1ZkhRlqfO9GHr/Pai/suxxoDlRGbAqV5nbtjK99X6LlvFFcrNzEz3e33CBdpjWGt7XWNy64QTWzs6Euzcuev/+ey/nZo+pjTlJina43l+iK0aJlU+5hlADwCo8ZHzFuP1fytLIG/IFwGposEQldEdHQQzszMXbrr0wgvW9/tmTltx58ALAFvWWnfa6tt3f+t3f+/Xe8ms0pTnfceUcjHDgjDuKL+V03460l4LA2hs+DxYnAiSeYCap9UX6Mgu8zy2edJAXsc3LxBueDPHg1COxyy6l5RB5xdeOHTjDe8aGW4liZGBeDyLgNK601HTMzN//Gd/8Jdf+YIgA0ieJ9aa0mpmn3g37BuZDzDzz8ydUuOLEkD/JBa6qba1ZKvHEACEQTgxcWzPnt0XXnDJihVLwlA53mEYUBSpMKCZmdl7vvOtz3/hN5/Y8WAcRdbmuUkHNJcznMUUGdOzgB4AwA2r37YIBdBg4E5q3s2gGz8n8ltvsQHwvdz4gTjQXC9MBgLTb+p4KgAREaBrFKk1aVJaURAGUZ7nQ53R66655dKLty5btjIM4yxLXjv28r59e3Y9te3oi4dVQFqpPE8LbqHzuXLXptO7XVyWtZ5p9DQAOq0AKlljBXmSiEgrdGl2R9eMACBNM0IKw4iUFra5yYU5CAKllcuxe0fdOVzsi3UWRM9pDjufqUDiqQHQGwkkDiYi4PXFgeR1x4He5PH4ti2ChFykFozjEPjq5JwV6TAOyQeNDBCEkRYWyyZPUxZfxMjWGDFc8FO5rNepOpMwnHn4nKmx39/H7jwgALAIIrvhQ4AgBGJFhMkPYcn9LDMgx34rJ8uwFIixxpbQ8QkvKcuifSJRzoIs0ItRAH2v6O9b5RVxhA6X20UAtOxalosIiQi6puPFFPrCY5N6dbOr57KuZ0dVnlurPjwrmuvsRKK/r+JANUUmfrayI06CIBCyCIKIda1byyE1Um945zpsiBTjxkqOWDkF8Uzk27+nDfQWkD7yOp6fsbe9oW+QilyCwoLIniSFjO4vYGuMRqgzUMuWQUVjjcE4oZz6MtNGAi3G9xSKrFYEBegnp1Uc35ITK+B4nZ55Yn0JOAtXrRFOzHg5GwBq1hnYEIXPj4DgCpKKkjAsx2U50VTkIWqDFypaL5x9o+ctIYHcpFz+J2IDeTvIccZLmnSJkwpmWDQ9rxk2XPG4oQ6dxXLXFqMXJsK5sUEQwILTh9+yrwwkOMsCoIIKCfU2QyXBrV6IcnpKS/+pGdHM3G7Hmzeeu2P73jDQ87fbW8uIXuB5Sdh3dlCpskoubMUHh0pnySKNt5yWobtvvmcsYZqm69av/vlf/ESepTh/iOE/rcfcxsXFWJ2B4QSL+xQWF6EMEdM0u/yKi29/1y0jI8PGGDxRL/hmLRoJtJiOhpCIbrzp6k6nddHm87Msn99pulkNgBbAjdKugLc/NNS+7vorAeDqay+bmJpERK2VUqoRRYtzqdGhtWfZ52LpdvvTUzN5lo+OjXzoR9/74Y++DwA67daeXfuOH588dmyi10uQQKsmarX4Ai7rVt5wVj12iKLg4ks2XX/j1htu3HrF1kuWLRuHsniYZd/+Q48/uuPRR7Y/8vATzx86UrksbwU+0Gk7nsXkxp9VkxmYJYqjCzdvuOnmqy6/8pKlS8fKfwIAJNy48VzH9Xzx6MsvPP+i9UMJmtVIoFrgZ3a2ay0vWTK2fsPaH/6Rd//Sr/xLRHjm6Wf/91/7zb179r9w+Gg/SaMobLdaiNBIoEYCDVphisbHxwDAGrtj+96DBw//5E996JwVS//u63d/6StfXXvO6k6nPTQ8JMJsudnxjRe2gBnkRs0CwpIlo71u/4ltuwDgkYefXDa8xM3VrrVWbVYDoO8GJknT7IH7Hmfmndv3BmHQGD0NgN6QPSRRGG7btvPxx3a+8sprQRiISHOTmjjQG3LNMM/y116b2PPU/jBoANR4YW9KlVl2s7He2nVh3w9e2CLtznHCcaTNagD0Oq3p5t40AGpWA6BmNasBULMaADWrAVCzGgA1q1kNgJrVAKhZDYCa1QCoWc1qANSsBkDNagDUrAZAzWoA1KxmNQBqVgOgZjUAalYDoGY1qwFQsxoANasBULMaADWrWQ2AmtUAqFkNgJrVAKhZzWoA1KwGQM1qANSsBkDNagDUrGY1AGrWmV//P3RXPwS3aZ7MAAAAAElFTkSuQmCC';
  // Thêm câu mới vào đây: ['từ khóa 1|từ khóa 2', 'câu trả lời'] (từ khóa viết không dấu)
  const FAQ = [
    ['xin chao|chao ban|chao|hello|hi|helo|alo|hey', ['Chào bạn! Mình giúp gì được cho bạn?', 'Xin chào! Bạn muốn hỏi gì về July?', 'Hi bạn, mình nghe đây!']],
    ['chao buoi sang|good morning', 'Chào buổi sáng! Chúc bạn một ngày vui.'],
    ['chuc ngu ngon|ngu ngon|di ngu|good night', 'Chúc bạn ngủ ngon nha!'],
    ['khoe khong|ban khoe|the nao roi', 'Mình khỏe, cảm ơn bạn. Còn bạn thì sao?'],
    ['minh khoe|toi khoe|cung khoe|binh thuong', 'Vậy tốt quá! Bạn cần mình giúp gì không?'],
    ['ban la ai|ten gi|ban ten la gi|bot la ai', 'Mình là bot hỏi đáp của July.'],
    ['lam duoc gi|giup gi|biet gi|huong dan|giup minh|help', 'Bạn hỏi mình về: lưu, đổi ảnh, chỉnh thẻ, tài khoản, giao diện, thời tiết, cộng đồng, đăng nhập nhé.'],
    ['cam on|thank|thanks|tks', ['Không có gì nha!', 'Rất vui được giúp bạn.']],
    ['tam biet|bye|hen gap lai', 'Tạm biệt, hẹn gặp lại bạn!'],
    ['xin loi|sorry', 'Không sao đâu nha.'],
    ['gioi qua|hay qua|dep qua|tuyet|xin qua', 'Cảm ơn bạn nhiều!'],
    ['buon qua|minh buon|toi buon|chan qua', 'Mình tiếc là bạn đang không vui. Bạn thử nói chuyện với một người thân hoặc bạn bè nhé.'],
    ['may gio|gio la may|bay gio', () => 'Bây giờ là ' + new Date().toLocaleTimeString('vi', { hour: '2-digit', minute: '2-digit' }) + '.'],
    ['ngay may|hom nay la|thu may', () => 'Hôm nay là ' + new Date().toLocaleDateString('vi', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }) + '.'],
    ['ok|oke|okay|duoc roi', 'Oke nha!'],
    ['luu|luu ngay', 'Sửa hồ sơ hoặc ảnh thì bấm "Lưu ngay". Các công tắc thì tự lưu.'],
    ['tai anh|up anh|doi anh|kho anh|anh lon|anh nho|them anh', 'Vào Kho ảnh, tải ảnh lên, chọn "Ảnh lớn" hoặc "Ảnh nhỏ" rồi bấm Lưu.'],
    ['rich presence|chinh the|sua the|nut 1|nut 2', 'Vào Hồ sơ, bấm "Chỉnh thẻ" trong keyframe rồi chọn mục cần sửa.'],
    ['them tai khoan|doi tai khoan|chuyen tai khoan|quan ly tai khoan', 'Bấm nút "Quản lý tài khoản" trên thanh trên cùng. Tối đa 2 tài khoản.'],
    ['doi mau|giao dien|anh nen|hinh nen', 'Bấm nút ⋮, chọn tab Giao diện, chỉnh xong bấm "Lưu thay đổi".'],
    ['thoi tiet|mui gio', 'Bấm nút ⋮ rồi chọn tab Thời tiết hoặc Múi giờ.'],
    ['dang xuat|phien dang nhap', 'Bấm nút ⋮, chọn "Phiên đăng nhập".'],
    ['cong dong|chia se|dung mau|xoa mau', 'Ở mục Cộng đồng bạn có thể chia sẻ thẻ, dùng mẫu của người khác hoặc xóa mẫu của mình.'],
    ['discord', 'Thẻ trên July hiện chỉ là bản xem trước, chưa hiện lên Discord thật.'],
    ['dang nhap|dang ky', 'Bạn đăng nhập hoặc đăng ký ở Trang chính.'],

    // ===== 120+ nhóm giao tiếp bổ sung (giữ nguyên toàn bộ FAQ cũ phía trên) =====
    ['ban dang lam gi|dang lam gi do|lam gi day|bot dang lam gi', ['Mình đang ở đây để trò chuyện và hỗ trợ bạn nè.', 'Mình đang chờ câu hỏi thú vị tiếp theo của bạn!']],
    ['ban o dau|ban den tu dau|bot o dau', 'Mình là trợ lý ảo nên không có vị trí ngoài đời thật nha.'],
    ['ban bao nhieu tuoi|may tuoi|tuoi cua ban', 'Mình là bot nên không có tuổi như con người.'],
    ['ban la nam hay nu|gioi tinh cua ban|ban la con trai hay con gai', 'Mình là trợ lý ảo, không có giới tính.'],
    ['ban co ten khac khong|goi ban la gi|nen goi ban la gi', 'Bạn có thể gọi mình là July nhé!'],
    ['ban co ngu khong|ban co met khong|ban co nghi ngoi khong', 'Mình không cần ngủ hay nghỉ như con người, nhưng bạn nhớ nghỉ ngơi đầy đủ nhé.'],
    ['ban co thong minh khong|ban thong minh khong', 'Mình cố gắng trả lời hữu ích nhất có thể. Nếu chưa đúng, bạn cứ nói rõ hơn nha.'],
    ['ban co that khong|ban co phai nguoi that khong|co phai nguoi khong', 'Mình là bot trò chuyện, không phải người thật.'],
    ['noi chuyen di|tro chuyen voi minh|tam su di|ke chuyen di', 'Được chứ! Hôm nay có chuyện gì thú vị muốn kể mình nghe không?'],
    ['minh dang buon|toi dang buon|tam trang khong tot', 'Mình nghe bạn đây. Nếu muốn, bạn có thể kể điều gì đang làm bạn không vui.'],
    ['minh dang vui|toi dang vui|hom nay vui qua', 'Nghe vui quá! Mong niềm vui đó sẽ kéo dài cả ngày nha.'],
    ['minh met|toi met|met moi qua|duoi qua', 'Bạn thử nghỉ một chút, uống nước và thư giãn nhé.'],
    ['minh chan|toi chan|khong biet lam gi|chan khong biet lam gi', 'Bạn có thể nghe nhạc, đọc gì đó, chơi một trò nhẹ nhàng hoặc kể mình nghe một chủ đề bạn thích.'],
    ['minh lo lang|toi lo lang|dang hoi hop|hoi hop qua', 'Hít thở chậm và chia nhỏ việc cần làm có thể giúp bạn bình tĩnh hơn. Bạn không cần giải quyết mọi thứ cùng lúc.'],
    ['minh tuc|toi buc minh|kho chiu qua|dang gian', 'Có vẻ bạn đang khó chịu. Thử tạm dừng một chút rồi nói chuyện khi bình tĩnh hơn nhé.'],
    ['minh co the hoi khong|cho hoi chut|hoi chut duoc khong', 'Tất nhiên rồi! Bạn cứ hỏi điều bạn muốn biết.'],
    ['ban co the giup minh khong|giup toi voi|can giup do', 'Mình sẽ cố gắng. Bạn mô tả rõ điều đang cần hỗ trợ nhé.'],
    ['minh khong hieu|khong hieu gi het|giai thich lai', 'Không sao nha. Bạn gửi phần chưa hiểu, mình sẽ giải thích lại đơn giản hơn.'],
    ['noi ro hon|giai thich ro hon|chi tiet hon chut', 'Được nha. Bạn muốn mình làm rõ phần nào?'],
    ['tra loi ngan gon|noi ngan thoi|rut gon lai', 'Oke, mình sẽ trả lời ngắn gọn hơn.'],
    ['noi chi tiet|phan tich ky|giai thich day du', 'Được, mình sẽ trình bày từng ý rõ ràng hơn.'],
    ['lap lai di|nhac lai|noi lai cau vua roi', 'Mình có thể nhắc lại. Bạn muốn mình lặp lại phần nào?'],
    ['khong phai|sai roi|ban nham roi', 'Cảm ơn bạn đã nhắc! Bạn chỉ giúp mình chỗ chưa đúng để mình sửa nhé.'],
    ['dung roi|chinh xac|chuan roi|chinh xac do', 'Tuyệt, vậy là mình hiểu đúng ý bạn rồi!'],
    ['khong sao dau|bo qua di|khong van de', 'Oke nha, mình tiếp tục nhé.'],
    ['that ha|co that khong|that khong vay', 'Mình sẽ cố gắng kiểm tra và giải thích rõ. Nếu là thông tin mới, bạn nên đối chiếu nguồn đáng tin cậy nhé.'],
    ['tai sao vay|vi sao the|sao lai nhu vay', 'Bạn gửi thêm tình huống cụ thể nhé, mình sẽ giải thích nguyên nhân.'],
    ['y nghia la gi|nghia la sao|la gi vay', 'Bạn gửi từ hoặc câu cần giải nghĩa nha.'],
    ['dich giup minh|dich cau nay|translate', 'Bạn gửi nội dung cần dịch và ngôn ngữ muốn dịch sang nhé.'],
    ['viet giup minh|soan giup minh|viet mot doan', 'Bạn cho mình biết chủ đề và kiểu văn phong mong muốn nhé.'],
    ['kiem tra chinh ta|sua loi chinh ta|kiem tra loi viet', 'Gửi đoạn văn của bạn, mình sẽ kiểm tra chính tả và cách diễn đạt.'],
    ['cho vi du|vi du di|lay mot vi du', 'Được nha. Bạn nói rõ chủ đề để mình đưa ví dụ phù hợp.'],
    ['ban co biet lap trinh khong|biet code khong|giup code', 'Mình có thể hỗ trợ giải thích và viết code. Bạn gửi ngôn ngữ hoặc đoạn code đang làm nhé.'],
    ['html la gi|css la gi|javascript la gi', 'HTML tạo cấu trúc trang web, CSS định dạng giao diện, còn JavaScript xử lý tương tác.'],
    ['hoc code bat dau tu dau|muon hoc lap trinh|nen hoc code gi', 'Bạn có thể bắt đầu với HTML, CSS và JavaScript nếu muốn làm web. Hãy học từng phần và thực hành dự án nhỏ.'],
    ['loi code|code bi loi|khong chay duoc code', 'Bạn gửi thông báo lỗi và đoạn code liên quan, mình sẽ giúp tìm nguyên nhân.'],
    ['discord la gi|hoi discord|ve discord', 'Discord là nền tảng trò chuyện bằng tin nhắn, giọng nói và cộng đồng máy chủ.'],
    ['tao bot discord|lam bot discord|bot discord nhu the nao', 'Bạn có thể tạo ứng dụng bot trong Discord Developer Portal rồi dùng thư viện như discord.js hoặc discord.py.'],
    ['minecraft la gi|hoi minecraft|ve minecraft', 'Minecraft là trò chơi sandbox nơi người chơi khám phá, xây dựng và sinh tồn trong thế giới khối vuông.'],
    ['tao server minecraft|mo server minecraft|lam may chu minecraft', 'Bạn cần chọn phần mềm máy chủ, phiên bản, cấu hình tài nguyên và cách kết nối. Mình có thể hướng dẫn từng bước.'],
    ['plugin minecraft|cai plugin|them plugin', 'Plugin thường dùng cho máy chủ Paper hoặc Spigot. Hãy kiểm tra đúng phiên bản và tải từ nguồn đáng tin cậy.'],
    ['mod minecraft|cai mod|them mod', 'Mod thường cần đúng phiên bản Minecraft và mod loader như Fabric hoặc Forge.'],
    ['fabric la gi|forge la gi|paper la gi', 'Fabric và Forge là mod loader cho client; Paper là phần mềm máy chủ hỗ trợ plugin Bukkit.'],
    ['minecraft bi crash|game bi vang|mo game khong len', 'Bạn gửi crash log hoặc latest.log cùng danh sách mod để mình kiểm tra nhé.'],
    ['ping cao|lag mang|mang bi lag', 'Bạn thử kiểm tra kết nối, tắt tải xuống nền và so sánh ping ở nhiều máy chủ.'],
    ['fps thap|minecraft giat|game giat lag', 'Hãy kiểm tra mod tối ưu, khoảng cách render, ứng dụng chạy nền và driver đồ họa phù hợp.'],
    ['cam on ban nhieu|cam on july|thanks july', ['Không có gì nha!', 'Luôn sẵn lòng hỗ trợ bạn trong khả năng của mình.']],
    ['xin chao july|hello july|hi july|alo july', ['July có mặt! Bạn cần mình giúp gì?', 'Xin chào! Hôm nay mình có thể hỗ trợ gì cho bạn?']],
    ['july oi|oi july|hey july', ['Mình nghe đây!', 'Có July đây, bạn cần gì nè?']],
    ['july dau roi|bot dau roi|co ai khong', 'Mình vẫn ở đây. Bạn cứ nhắn nhé!'],
    ['ban nghe thay khong|co doc duoc khong|co nhan duoc khong', 'Mình nhận được tin nhắn của bạn rồi nha.'],
    ['chuc mot ngay tot lanh|ngay moi vui ve|good day', 'Chúc bạn một ngày thật vui và thuận lợi!'],
    ['chuc buoi toi|buoi toi vui ve|good evening', 'Chúc bạn buổi tối bình yên và thư giãn nhé!'],
    ['chuc cuoi tuan vui ve|cuoi tuan vui|happy weekend', 'Chúc bạn cuối tuần vui vẻ, có thời gian nghỉ ngơi và làm điều mình thích!'],
    ['chuc mung|xin chuc mung|congratulations', 'Chúc mừng nha! Mong mọi điều tốt đẹp tiếp tục đến với bạn.'],
    ['sinh nhat vui ve|happy birthday|chuc mung sinh nhat', 'Chúc mừng sinh nhật! Chúc bạn tuổi mới nhiều niềm vui và đạt được những điều mong muốn.'],
    ['giang sinh vui ve|merry christmas|chuc noel vui', 'Merry Christmas! Chúc bạn một mùa Giáng sinh ấm áp và nhiều niềm vui.'],
    ['nam moi vui ve|happy new year|chuc mung nam moi', 'Chúc mừng năm mới! Chúc bạn luôn vui vẻ, học tập và làm việc thuận lợi.'],
    ['ban thich mau gi|mau yeu thich|thich mau nao', 'Mình không có sở thích cá nhân, nhưng có thể giúp bạn phối màu theo phong cách bạn thích.'],
    ['goi y mau sac|phoi mau|chon mau nao', 'Bạn có thể phối đen-trắng để tối giản, hoặc thêm một màu nhấn như xanh pastel hay hồng nhạt.'],
    ['goi y ten|dat ten gi|nghi ten giup', 'Bạn cho mình biết tên dùng cho bot, server, nhân vật hay dự án nhé.'],
    ['dat caption|viet caption|caption hay', 'Bạn muốn caption dễ thương, ngầu, hài hước hay tối giản?'],
    ['viet bio|tieu su|gioi thieu ban than', 'Mình có thể viết bio ngắn, chuyên nghiệp hoặc cá tính. Bạn gửi vài thông tin muốn đưa vào nhé.'],
    ['tao avatar|lam avatar|anh dai dien', 'Bạn mô tả màu sắc, chủ đề và phong cách avatar mong muốn nhé.'],
    ['tao logo|thiet ke logo|lam logo', 'Bạn gửi tên thương hiệu và phong cách muốn hướng tới, mình sẽ giúp lên ý tưởng logo.'],
    ['anh dep|hinh dep|tim anh', 'Bạn nói chủ đề và phong cách hình ảnh muốn tìm nhé.'],
    ['ban co the doc anh khong|xem anh duoc khong|phan tich anh', 'Bạn có thể gửi ảnh vào cuộc trò chuyện để mình xem và hỗ trợ.'],
    ['file la gi|doc file|xem tep', 'Bạn gửi tệp hoặc nói tên tệp và việc cần làm, mình sẽ hỗ trợ trong phạm vi đọc được.'],
    ['tai file o dau|gui file|xuat file', 'Nếu mình tạo được tệp, mình sẽ gửi đường dẫn tải ngay trong cuộc trò chuyện.'],
    ['toi muon hoc|can hoc bai|giup hoc bai', 'Bạn gửi đề bài hoặc nội dung cần học, mình sẽ hướng dẫn từng bước.'],
    ['toan hoc|bai toan|giai toan', 'Bạn gửi đề toán cụ thể nhé, mình sẽ trình bày cách giải.'],
    ['vat ly|bai vat ly|hoi vat ly', 'Bạn gửi câu hỏi hoặc bài tập Vật lí để mình hỗ trợ.'],
    ['hoa hoc|bai hoa|hoi hoa hoc', 'Bạn gửi nội dung Hóa học cần giải thích nhé.'],
    ['lich su|bai lich su|hoi lich su', 'Bạn muốn tìm hiểu giai đoạn hoặc sự kiện lịch sử nào?'],
    ['dia ly|bai dia ly|hoi dia ly', 'Bạn gửi câu hỏi Địa lí hoặc ảnh đề bài nhé.'],
    ['tieng anh|hoc tieng anh|english', 'Mình có thể giúp từ vựng, ngữ pháp, dịch và luyện viết tiếng Anh.'],
    ['ngu phap tieng anh|grammar|cau truc tieng anh', 'Bạn gửi câu hoặc chủ điểm ngữ pháp cần giải thích nha.'],
    ['tu vung tieng anh|hoc tu moi|vocabulary', 'Bạn muốn học từ vựng theo chủ đề nào?'],
    ['phat am|doc tieng anh|pronunciation', 'Bạn gửi từ hoặc câu cần luyện phát âm, mình sẽ hướng dẫn cách đọc bằng phiên âm và mẹo đọc.'],
    ['ke chuyen vui|noi gi vui|cho vui di', 'Một câu hỏi vui nhé: nếu có thể xây một thế giới Minecraft bất kỳ, bạn sẽ chọn chủ đề gì?'],
    ['ke mot cau dua|noi dua di|dua vui', 'Vì sao lập trình viên thích bóng tối? Vì trong đó ít bug hơn… đôi khi thôi!'],
    ['cho minh dong luc|co vu minh|dong vien minh', 'Cứ tiến từng bước nhỏ nhé. Chậm một chút vẫn là đang tiến về phía trước.'],
    ['minh lam duoc|toi lam duoc khong|co nen tiep tuc', 'Bạn có thể thử chia mục tiêu thành những phần nhỏ và hoàn thành từng phần một.'],
    ['that bai roi|minh lam hong|khong thanh cong', 'Một lần chưa thành công không có nghĩa là bạn không thể làm được. Hãy xem mình học được gì từ lần này nhé.'],
    ['minh xin loi ban|toi xin loi|sorry july', 'Không sao nha. Mình ở đây để hỗ trợ bạn tiếp tục.'],
    ['ban co ghet ai khong|ban co ghe ai|ghet khong', 'Mình không có cảm xúc cá nhân như con người.'],
    ['ban co thich minh khong|ban quy minh khong', 'Mình là bot nên không có tình cảm cá nhân, nhưng mình luôn có thể trò chuyện và hỗ trợ bạn một cách tôn trọng.'],
    ['ban co nho minh khong|nho toi khong|biet minh la ai khong', 'Mình có thể dựa vào nội dung đang có trong cuộc trò chuyện để hỗ trợ bạn.'],
    ['giu bi mat|bao mat thong tin|thong tin rieng tu', 'Bạn đừng gửi mật khẩu, mã OTP hoặc thông tin nhạy cảm vào khung chat nhé.'],
    ['mat khau|quen mat khau|lo mat khau', 'Nếu quên mật khẩu, hãy dùng chức năng khôi phục chính thức của dịch vụ và không chia sẻ mã xác minh cho người khác.'],
    ['tai khoan bi khoa|khong dang nhap duoc|loi dang nhap', 'Bạn kiểm tra thông báo lỗi, kết nối mạng và thử quy trình khôi phục chính thức nhé.'],
    ['web bi loi|trang web loi|khong vao duoc web', 'Bạn thử tải lại trang, kiểm tra mạng và gửi ảnh hoặc nội dung lỗi để mình xem nhé.'],
    ['nut khong bam duoc|khong hoat dong|tinh nang khong chay', 'Bạn cho mình biết nút nào, thao tác trước đó và thiết bị/trình duyệt đang dùng nhé.'],
    ['giao dien bi loi|hien thi sai|loi giao dien', 'Bạn gửi ảnh chụp màn hình và mô tả phần hiển thị sai để mình kiểm tra.'],
    ['doi ngon ngu|tieng viet|language', 'Bạn tìm mục cài đặt ngôn ngữ của ứng dụng hoặc trang web để thay đổi nếu có hỗ trợ.'],
    ['che do toi|dark mode|giao dien toi', 'Nếu ứng dụng có hỗ trợ, bạn vào phần Giao diện hoặc Appearance để bật chế độ tối.'],
    ['che do sang|light mode|giao dien sang', 'Nếu ứng dụng có hỗ trợ, bạn vào phần Giao diện hoặc Appearance để bật chế độ sáng.'],
    ['xoa du lieu|xoa lich su|reset cai dat', 'Hãy kiểm tra kỹ trước khi xóa vì thao tác này có thể không khôi phục được dữ liệu.'],
    ['cap nhat|update|phien ban moi', 'Bạn nên cập nhật từ trang chủ hoặc cửa hàng ứng dụng chính thức và đọc ghi chú phiên bản.'],
    ['ung dung khong tuong thich|khong ho tro thiet bi|khong cai duoc app', 'Bạn kiểm tra yêu cầu hệ điều hành, kiến trúc thiết bị và thông tin tương thích từ nhà phát triển.'],
    ['may tinh cham|pc cham|windows cham', 'Bạn có thể kiểm tra ứng dụng khởi động cùng Windows, dung lượng trống và mức sử dụng CPU/RAM.'],
    ['chrome bi cham|trinh duyet cham|web cham', 'Thử đóng tab không dùng, tắt tiện ích không cần thiết và cập nhật trình duyệt.'],
    ['wifi yeu|mat wifi|khong co internet', 'Bạn thử kiểm tra router, kết nối lại Wi-Fi và xem thiết bị khác có vào mạng được không.'],
    ['hen gap lai july|gap lai sau|see you', 'Hẹn gặp lại bạn nha! Chúc bạn một ngày tốt lành.'],
    ['bye bye|tam biet nha|chao nhe', 'Tạm biệt nha, chúc bạn mọi điều tốt đẹp!'],
    ['gui loi chao|chao moi nguoi|hello everyone', 'Xin chào mọi người! Chúc mọi người có một ngày thật vui.'],
    ['ban co cau hoi khong|hoi minh di|hoi toi di', 'Nếu được hỏi, mình muốn biết dự án hoặc ý tưởng nào bạn đang hào hứng thực hiện nhất.'],
    ['khong biet nua|chua nghi ra|de minh xem', 'Không cần vội đâu. Khi nào nghĩ ra, bạn cứ nhắn tiếp nhé.'],
    ['doi chut|cho chut|mot lat', 'Oke, bạn cứ thong thả nha.'],
    ['xong roi|hoan thanh roi|da xong', 'Tuyệt vời! Bạn muốn kiểm tra lại kết quả không?'],
    ['bat dau thoi|tien hanh|let start', 'Bắt đầu thôi! Bạn gửi yêu cầu đầu tiên nhé.'],
    ['co the lam nhanh khong|nhanh len|can gap', 'Mình sẽ trả lời thẳng vào phần quan trọng nhất có thể.'],
    ['ban co dang online khong|online khong|con hoat dong khong', 'Mình đang phản hồi trong cuộc trò chuyện này nha.'],
    ['bot bi loi|july bi loi|khong tra loi', 'Có thể câu hỏi chưa khớp từ khóa. Bạn thử diễn đạt cách khác hoặc thêm chi tiết nhé.'],
    ['khong co cau tra loi|khong tim thay|bot khong biet', 'Mình chưa có câu trả lời phù hợp cho câu đó. Bạn thử hỏi cụ thể hơn nhé.'],
    ['lam sao de hoi|cach su dung bot|su dung july', 'Bạn chỉ cần nhập câu hỏi tự nhiên vào ô chat. Hãy dùng từ khóa rõ ràng để bot dễ nhận diện hơn.'],
    ['them cau tra loi|cap nhat faq|them hoi dap', 'Bạn có thể thêm một dòng FAQ mới trong mảng FAQ theo đúng cấu trúc đang dùng.'],
    ['cam on vi da giup|ban huu ich qua|rat huu ich', 'Mình rất vui vì câu trả lời có ích với bạn!'],
    ['chuc ban vui ve|chuc july vui|have a nice day', 'Cảm ơn bạn! Chúc bạn cũng có một ngày thật tuyệt.'],
    ['tot lam|lam tot lam|good job', 'Cảm ơn bạn nha! Mình sẽ tiếp tục cố gắng hỗ trợ tốt hơn.'],
    ['that tuyet|qua tuyet|awesome', 'Tuyệt quá! Cảm ơn bạn đã chia sẻ.'],
    ['minh dong y|toi dong y|agree', 'Oke, vậy mình thống nhất như thế nhé.'],
    ['minh khong dong y|khong dong y|disagree', 'Không sao, bạn nói thêm lý do để mình hiểu góc nhìn của bạn nhé.'],
    ['ban nghi sao|y kien cua ban|ban thay the nao', 'Mình có thể phân tích ưu và nhược điểm nếu bạn cho biết tình huống cụ thể.'],
    ['chon gi bay gio|nen chon cai nao|giua hai cai', 'Bạn cho mình biết các lựa chọn và điều bạn ưu tiên, mình sẽ giúp so sánh.'],
    ['co nen mua khong|nen dung khong|co dang thu khong', 'Bạn gửi tên sản phẩm hoặc dịch vụ cùng nhu cầu sử dụng để mình đánh giá các điểm cần cân nhắc.'],
    ['gia bao nhieu|bao nhieu tien|cost', 'Bạn đang hỏi giá của món đồ hoặc dịch vụ nào? Giá có thể thay đổi theo nơi bán và thời điểm.'],
    ['tim thong tin|tra cuu|kiem tra thong tin', 'Bạn nêu rõ nội dung cần tra cứu nhé. Với thông tin mới, mình sẽ ưu tiên nguồn đáng tin cậy.'],
    ['tin tuc moi|co gi moi|cap nhat moi', 'Bạn muốn cập nhật tin tức về lĩnh vực nào?'],
    ['thoi tiet hom nay|troi the nao|hom nay mua khong', 'Bạn cho mình biết khu vực cần xem thời tiết nhé.'],
    ['mui gio hien tai|bay gio may gio|gio dia phuong', () => 'Theo đồng hồ của thiết bị, hiện tại là ' + new Date().toLocaleTimeString('vi', { hour: '2-digit', minute: '2-digit' }) + '.'],
    ['ngay hom nay|hom nay ngay may|lich hom nay', () => 'Hôm nay là ' + new Date().toLocaleDateString('vi', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }) + '.'],
    ['hen gio|nhac toi|dat nhac nho', 'Mình không tự tạo nhắc nhở trong khung chat này, nhưng bạn có thể dùng ứng dụng Lịch hoặc Nhắc việc trên thiết bị.'],
    ['ban co the gui tin nhan khong|gui message|nhan tin giup', 'Mình có thể soạn nội dung để bạn sao chép, còn việc gửi cần bạn thực hiện trong ứng dụng tương ứng.'],
    ['ban co the mo app khong|mo ung dung|dieu khien may tinh', 'Mình không thể tự điều khiển thiết bị của bạn từ khung chat này.'],
    ['can lam gi tiep|buoc tiep theo|tiep theo la gi', 'Bạn gửi mục tiêu hiện tại hoặc kết quả vừa làm, mình sẽ gợi ý bước tiếp theo.'],
    ['ket thuc|dung lai|stop', 'Được nha, mình dừng tại đây. Khi cần hỗ trợ nội dung khác, bạn có thể bắt đầu yêu cầu mới.']

    // ===== Các chức năng trong phần điều khiển =====
    ,['dieu khien|dieu khien nhanh|bang dieu khien|chuc nang|cac chuc nang|july co gi', 'July có: Tổng quan, Hồ sơ, Cộng đồng, Kho ảnh, Treo Voice, Trả lời tự động và Shortcuts. Bạn muốn hỏi mục nào?'],
    ['tong quan|trang tong quan', 'Tổng quan hiện ID người dùng, thiết bị, cách đăng nhập, số ảnh trong kho, điều khiển nhanh và nhật ký hoạt động.'],
    ['bat july|tat july|cong tac july', 'Công tắc "Bật July" nằm ở góc trên của trang Tổng quan, cạnh đồng hồ thời gian đã mở.'],
    ['chep id|copy id|id nguoi dung', 'Ở trang Tổng quan, bấm "Chép ID" để sao chép ID người dùng.'],
    ['nhat ky|nhat ky hoat dong|xem loi|lich su hoat dong', 'Nhật ký hoạt động ở trang Tổng quan. Bấm "Tất cả" hoặc "Lỗi" để lọc, nút mũi tên tròn để tải lại.'],
    ['ho so|muc ho so|phan ho so', 'Hồ sơ là nơi chỉnh thẻ Rich Presence, thêm keyframe, bật Timeline và xem trước thẻ.'],
    ['timeline|keyframe|them keyframe', 'Trong Hồ sơ, bấm "Thêm keyframe" rồi bật Timeline. Nút phát ở ô Xem trước sẽ chạy thử lần lượt các thẻ.'],
    ['rich presence la gi|loai hoat dong|dang choi|dang xem|dang nghe|dang stream', 'Rich Presence là thẻ hoạt động của bạn. Bạn chọn loại như Đang chơi, Đang xem, Đang nghe hoặc Đang stream. Trên July đây là bản xem trước.'],
    ['treo voice|voice|kenh thoai|mic|tai nghe', 'Vào Treo Voice, nhập tên kênh rồi bật "Kết nối". Có thể bật hoặc tắt mic và tai nghe. Hiện đây là bản demo, chưa vào kênh Discord thật.'],
    ['afk|che do afk|tra loi tu dong|tu dong tra loi', 'Vào Trả lời tự động, nhập tin nhắn rồi bật lên (hoặc bật "Chế độ AFK" ở Tổng quan). Hiện đây là bản demo, chưa gửi tin nhắn thật.'],
    ['shortcut|shortcuts|them lenh|lenh tat|tao lenh', 'Vào Shortcuts, nhập tên lệnh (ví dụ .work), ghi mỗi bước một dòng rồi bấm "Thêm lệnh".'],
    ['kho anh la gi|xoa anh|quan ly anh', 'Kho ảnh là nơi tải lên, xóa và chọn ảnh lớn, ảnh nhỏ cho thẻ.']
    ,['web nay la gi|july la gi|trang web nay', 'July là bảng điều khiển để tạo thẻ hoạt động, quản lý ảnh, treo voice, trả lời tự động và lệnh tắt. Một số phần đang là demo.']
    ,['co mat phi khong|mien phi khong|gia july', 'Mình không thấy thông tin về phí trong trang này.']
    ,['luu tu dong|co tu luu khong|mat du lieu', 'Công tắc tự lưu. Khi thấy thanh "Thay đổi chưa lưu" thì bấm "Lưu ngay".']
    ,['huy thay doi|hoan tac', 'Bấm "Hủy" trên thanh "Thay đổi chưa lưu". Trong trình chỉnh thẻ, mỗi mục cũng có nút hoàn tác.']
    ,['dien thoai|mobile', 'Trang có bố cục cho màn hình nhỏ, bạn mở bằng trình duyệt điện thoại được.']
    ,['nen tang|playstation|xbox|meta quest', 'Trong trình chỉnh thẻ, chọn Nền tảng: Máy tính, Meta Quest, Xbox hoặc PlayStation.']
    ,['loai hoat dong', 'Có Đang chơi, Đang xem, Đang nghe, Đang stream, Đang thi đấu và Spotify.']
    ,['bot co phai ai khong|ban la ai that khong', 'Mình là bot trả lời theo dữ liệu có sẵn, chưa phải mô hình AI.']
    ,['bot hoat dong the nao|sao bot biet', 'Mình nhận ra chủ đề và ý bạn muốn hỏi, rồi chọn câu trả lời phù hợp. Một số trạng thái mình đọc ngay trên trang.']
  ];
  const norm = s => ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const faq = text => {
    let best = null, score = 0;
    for (const [keys, reply] of FAQ) {
      // cụm từ dài hơn được ưu tiên
      const s = Math.max(0, ...keys.split('|').map(k => text.includes(` ${k} `) ? k.length : 0));
      if (s > score) { score = s; best = reply; }
    }
    if (Array.isArray(best)) return best[Math.floor(Math.random() * best.length)];
    return typeof best === 'function' ? best() : best; // null = không biết, không trả lời
  };
  // ===== Bộ hiểu câu hỏi: nhận ra CHỦ ĐỀ + Ý MUỐN HỎI rồi mới trả lời =====
  const checked = k => document.querySelector(`[data-k="${k}"]`)?.checked;
  const read = id => document.getElementById(id)?.textContent.trim();
  const onOff = (k, t) => () => `${t} hiện đang ${checked(k) ? 'BẬT' : 'TẮT'}.`;
  // T(từ khóa, { la: là gì, bat: cách bật/làm, tat: cách tắt/xóa, dau: ở đâu, loi: khi lỗi, that: thật hay demo, tt: trạng thái hiện tại })
  const T = (keys, a) => ({ keys: keys.split('|'), a });
  const TOPICS = [
    T('treo voice|voice|kenh thoai|phong voice', { la: 'Treo Voice mô phỏng việc treo tài khoản trong một kênh thoại, có đồng hồ đếm thời gian.', bat: 'Cách bật Treo Voice:\n1. Vào mục Treo Voice.\n2. Nhập tên kênh.\n3. Gạt công tắc "Kết nối".\nBạn cũng có thể gạt nhanh ở Tổng quan.', tat: 'Gạt tắt công tắc "Kết nối" ở mục Treo Voice, hoặc công tắc Treo Voice ở Tổng quan.', dau: 'Trên thanh trên cùng có mục Treo Voice. Ở Tổng quan cũng có công tắc nhanh.', loi: 'Kiểm tra công tắc "Kết nối" đã bật chưa. Lưu ý đây là bản demo nên tài khoản không vào kênh Discord thật.', that: 'Treo Voice hiện là bản demo, chưa kết nối Discord thật.', tt: onOff('voiceOn', 'Treo Voice') }),
    T('mic|micro|microphone', { la: 'Công tắc Mic đặt trạng thái micro khi Treo Voice.', bat: 'Vào Treo Voice rồi gạt bật "Mic".', tat: 'Vào Treo Voice rồi gạt tắt "Mic".', dau: 'Công tắc Mic nằm trong mục Treo Voice.', that: 'Đây là demo nên không thu âm từ máy của bạn.', tt: onOff('mic', 'Mic') }),
    T('tai nghe|headphone|loa', { la: 'Công tắc Tai nghe đặt trạng thái nghe khi Treo Voice.', bat: 'Vào Treo Voice rồi gạt bật "Tai nghe".', tat: 'Vào Treo Voice rồi gạt tắt "Tai nghe".', dau: 'Công tắc Tai nghe nằm trong mục Treo Voice.', tt: onOff('ear', 'Tai nghe') }),
    T('afk|tra loi tu dong|tu dong tra loi|auto reply', { la: 'Chế độ AFK là tin nhắn trả lời sẵn khi bạn vắng mặt.', bat: '1. Vào Trả lời tự động.\n2. Nhập tin nhắn.\n3. Gạt "Bật" (hoặc bật "Chế độ AFK" ở Tổng quan).', tat: 'Gạt tắt "Chế độ AFK" ở Tổng quan hoặc công tắc "Bật" trong Trả lời tự động.', dau: 'Mục Trả lời tự động trên thanh trên cùng.', loi: 'Đây là bản demo nên chưa gửi tin nhắn thật cho ai.', that: 'Trả lời tự động hiện là demo.', tt: onOff('replyOn', 'Chế độ AFK') }),
    T('shortcut|shortcuts|lenh tat|lenh', { la: 'Shortcuts là các lệnh tắt gồm nhiều bước, bạn tự đặt tên.', bat: '1. Vào Shortcuts.\n2. Nhập tên lệnh, ví dụ .work\n3. Mỗi dòng ghi một bước.\n4. Bấm "Thêm lệnh".', tat: 'Trong Shortcuts, bấm "Xóa" ở lệnh muốn bỏ.', dau: 'Mục Shortcuts trên thanh trên cùng.', loi: 'Hãy điền cả tên lệnh và các bước rồi bấm "Thêm lệnh".', tt: () => 'Bạn đang có ' + (read('scn') || '0 lệnh') + '.' }),
    T('rich presence|the hoat dong|the', { la: 'Rich Presence là thẻ hoạt động: tên, chi tiết, trạng thái, ảnh, đồng hồ và nút.', bat: 'Vào Hồ sơ, bấm chỉnh thẻ trong keyframe, sửa nội dung rồi bấm "Lưu".', tat: 'Trong keyframe bạn có thể tắt phần thẻ Rich Presence.', dau: 'Trong mục Hồ sơ.', loi: 'Thử bấm Lưu rồi tải lại. Thẻ chỉ là bản xem trước, không hiện lên Discord thật.', that: 'Thẻ hiện là bản xem trước, chưa đẩy lên Discord.' }),
    T('anh lon', { la: 'Ảnh lớn là ảnh vuông chính của thẻ.', bat: 'Mở trình chỉnh thẻ, chọn mục "Ảnh lớn" rồi bấm vào một ảnh trong kho.', dau: 'Mục "Ảnh lớn" trong trình chỉnh thẻ.' }),
    T('anh nho', { la: 'Ảnh nhỏ là ảnh tròn ở góc ảnh lớn.', bat: 'Trong trình chỉnh thẻ chọn "Ảnh nhỏ" rồi chọn ảnh.', tat: 'Trong mục "Ảnh nhỏ", bấm "Bỏ ảnh nhỏ".', dau: 'Trong trình chỉnh thẻ.' }),
    T('kho anh|anh|hinh', { la: 'Kho ảnh chứa các ảnh dùng cho thẻ và hình nền.', bat: 'Vào Kho ảnh, bấm chọn tệp để tải lên. Cần đăng nhập trước. Ảnh được cắt vuông 512×512.', tat: 'Trong Kho ảnh, bấm xóa ở ảnh muốn bỏ.', dau: 'Mục Kho ảnh trên thanh trên cùng.', loi: 'Kiểm tra bạn đã đăng nhập, tệp đúng là ảnh và mạng ổn định.', tt: () => 'Kho của bạn đang có ' + (read('nimg') || '0') + ' ảnh.' }),
    T('keyframe|timeline', { la: 'Keyframe là một trạng thái của thẻ. Timeline chạy lần lượt các keyframe.', bat: 'Vào Hồ sơ, bấm "Thêm keyframe", bật "Timeline", rồi bấm nút phát ở ô Xem trước.', tat: 'Gạt tắt "Timeline" trong Hồ sơ.', dau: 'Trong mục Hồ sơ.', loi: 'Cần từ 2 keyframe trở lên mới thấy thẻ đổi qua lại.', tt: onOff('tl', 'Timeline') }),
    T('dong ho|bo dem|timer|dem nguoc', { la: 'Bộ đếm thời gian hiện thời gian đã trôi qua hoặc còn lại trên thẻ.', bat: 'Trong trình chỉnh thẻ, mở "Bộ đếm thời gian" và bật "Hiện đồng hồ". Chỉ đặt mốc kết thúc thì đếm ngược.', tat: 'Tắt "Hiện đồng hồ" trong mục Bộ đếm thời gian.', loi: 'Muốn lặp lại cần đủ mốc bắt đầu và kết thúc.' }),
    T('party|so nguoi', { la: 'Party hiện số người, ví dụ (2/5), cạnh Trạng thái.', bat: 'Trong trình chỉnh thẻ mở "Party", bật lên và nhập hai số lớn hơn 0.', tat: 'Tắt "Bật Party".' }),
    T('nut watch|watch|youtube|twitch', { la: 'Nút Watch dẫn tới video YouTube hoặc Twitch.', bat: 'Chọn loại "Đang stream", mở mục "Nút Watch" và dán link.', loi: 'Link phải là https của YouTube hoặc Twitch và loại phải là Đang stream.' }),
    T('spotify|nghe nhac', { la: 'Thẻ Spotify có nút "Nghe cùng".', bat: 'Chọn loại Spotify, mở "Nút Spotify" và dán link open.spotify.com.', loi: 'Kiểm tra loại hoạt động là Spotify và link đúng định dạng.' }),
    T('nut|nut bam|button', { la: 'Thẻ có tối đa 2 nút kèm link.', bat: 'Mở "Nút 1" hoặc "Nút 2", nhập chữ (tối đa 32 ký tự) và link https://', tat: 'Xóa chữ của nút.', loi: 'Nút cần có chữ và link bắt đầu bằng https://' }),
    T('cong dong|mau the|preset', { la: 'Cộng đồng là nơi chia sẻ và dùng thẻ mẫu.', bat: 'Vào Cộng đồng, bấm "Chia sẻ thẻ hiện tại lên cộng đồng".', tat: 'Bạn có thể xóa mẫu do chính mình chia sẻ.', dau: 'Mục Cộng đồng trên thanh trên cùng.', loi: 'Chia sẻ cần đăng nhập và có mạng.' }),
    T('thoi tiet|nhiet do', { la: 'Thời tiết lấy từ Open-Meteo theo thành phố bạn chọn.', bat: 'Bấm ⋮, chọn tab Thời tiết, gõ tên thành phố rồi nhấn Enter.', dau: 'Nút ⋮, tab Thời tiết.', loi: 'Kiểm tra mạng rồi chọn lại thành phố.' }),
    T('mui gio', { la: 'Múi giờ dùng cho biến thời gian trên thẻ.', bat: 'Bấm ⋮, tab Múi giờ: chọn trong danh sách, dùng giờ thiết bị hoặc đồng bộ theo thành phố.', dau: 'Nút ⋮, tab Múi giờ.' }),
    T('bien|placeholder', { la: 'Biến tự thay bằng dữ liệu: {city}, {temp:c}, {weather}, {humidity}, {time}.', bat: 'Ở ô nhập trong trình chỉnh thẻ, chọn "{ } Biến" để chèn.', loi: 'Biến thời tiết chỉ hiện khi đã tải được thời tiết.' }),
    T('giao dien|mau sac|hinh nen|anh nen|theme', { la: 'Bạn đổi được màu nền, khung, màu nhấn, ảnh nền và hiệu ứng.', bat: 'Bấm ⋮, tab Giao diện. Có sẵn bộ Đen, Đêm xanh, Hồng, Rừng. Xong bấm "Lưu thay đổi".', tat: 'Chọn lại bộ "Đen", ảnh nền "Không", hiệu ứng "Không".', dau: 'Nút ⋮, tab Giao diện.', loi: 'Đóng hộp mà chưa lưu thì giao diện trở về như cũ.' }),
    T('tai khoan|account|acc', { la: 'Bạn có thể lưu tối đa 2 tài khoản July và chuyển qua lại.', bat: 'Bấm "Quản lý tài khoản", chọn "+ Thêm tài khoản".', tat: 'Trong Quản lý tài khoản, bấm "Gỡ".', dau: 'Nút Quản lý tài khoản trên thanh trên cùng.', loi: 'Phiên hết hạn thì thêm lại tài khoản. Đừng gửi mật khẩu vào khung chat.' }),
    T('phien|phien dang nhap|thiet bi', { la: 'Phiên đăng nhập cho biết thiết bị nào đang dùng tài khoản.', tat: 'Bấm ⋮, tab Phiên đăng nhập, rồi "Đăng xuất" hoặc "Đăng xuất các phiên khác".', dau: 'Nút ⋮, tab Phiên đăng nhập.', loi: 'Thấy thiết bị lạ thì đăng xuất các phiên khác và đổi mật khẩu.' }),
    T('nhat ky|log', { la: 'Nhật ký ghi lại các thao tác gần đây.', dau: 'Trang Tổng quan, bên cạnh Điều khiển nhanh.', bat: 'Bấm "Tất cả" hoặc "Lỗi" để lọc, nút tròn để tải lại.' }),
    T('id', { la: 'ID là mã của tài khoản July.', bat: 'Ở Tổng quan bấm "Chép ID".', dau: 'Trang Tổng quan.', tt: () => 'ID của bạn: ' + (read('uid') || 'chưa có') })
  ];
  const INTENTS = [
    ['tt', 'dang bat chua|dang bat khong|bat chua|trang thai|may anh|bao nhieu|la bao nhieu|cua toi|cua minh|co dang'],
    ['loi', 'loi|khong duoc|khong chay|khong hien|bi hu|khong bat duoc|khong hoat dong'],
    ['that', 'that khong|co that|demo|len discord|hien tren discord'],
    ['tat', 'tat|xoa|go bo|huy|dung|bo'],
    ['dau', 'o dau|cho nao|muc nao|nam dau|tim dau'],
    ['bat', 'bat|lam sao|sao de|cach|the nao|lam the nao|huong dan|them|doi|chinh|sua|dung sao|tao|tai len|chia se|chep'],
    ['la', 'la gi|de lam gi|co tac dung|giai thich|nghia la']
  ].map(([k, w]) => [k, w.split('|')]);
  // chịu lỗi gõ sai 1 ký tự (từ dài từ 5 chữ)
  const near = (a, b) => {
    if (a === b) return true;
    if (b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1);
  };
  const has = (words, key) => {
    const k = key.split(' ');
    return words.some((_, i) => k.every((w, j) => near(words[i + j] || '', w)));
  };
  let lastTopic = null;
  const answer = q => {
    const text = norm(q), words = text.trim().split(' ');
    let topic = null, len = 0;
    for (const t of TOPICS) for (const k of t.keys) if (k.length > len && has(words, k)) { topic = t; len = k.length; }
    const intent = INTENTS.find(([, list]) => list.some(k => text.includes(` ${k} `)))?.[0];
    // hỏi nối tiếp: "còn tắt thì sao?"
    if (!topic && intent && words.length <= 5 && lastTopic?.a[intent]) topic = lastTopic;
    const chat = faq(text);
    if (topic && (intent || !chat)) {
      lastTopic = topic;
      const r = topic.a[intent] || topic.a.la;
      return typeof r === 'function' ? r() : r;
    }
    return chat || 'Mình chưa hiểu ý bạn. Bạn thử hỏi kiểu: "cách bật treo voice", "AFK đang bật chưa", "đổi ảnh nền ở đâu".';
  };
  // ===== TRÒ CHUYỆN: bot nhớ đang nói chuyện gì, hỏi lại và nói tiếp =====
  // Mỗi chuyện: say = câu mở (kèm câu hỏi), next = [từ khóa trả lời, câu đáp, chuyện nối tiếp], other = câu đáp khi không khớp
  const has2 = (t, keys) => new RegExp(` (${keys}) `).test(t);
  const CHAT = {
    an: { on: 'an com|an chua|an gi chua|doi bung|doi qua|them an|an gi bay gio|an gi ngon|doi muon chet',
      say: ['Nhắc tới ăn là thấy vui rồi đó. Bạn ăn gì chưa?', 'Ủa, đói bụng hả? Bạn ăn gì chưa đó?'],
      next: [['chua|chua an|dang doi|doi', ['Trời, đừng để bụng đói nha. Bạn đang thèm món gì?'], 'mon'], ['roi|an roi|moi an|vua an', ['Giỏi ta. Nay ăn món gì vậy, kể nghe với?'], 'mon']],
      other: ['Vụ ăn uống là phải tính kỹ à nha. Bạn thèm món gì nhất lúc này?'], then: 'mon' },
    mon: { next: [['pho|bun|hu tieu|mi|banh canh', ['Món nước hả, húp miếng nóng nóng là đã. Bạn thích bỏ nhiều ớt không?']], ['com|com tam', ['Cơm thì chắc bụng khỏi bàn. Có miếng sườn nướng nữa là hết ý ha.']], ['tra sua|che|banh|kem', ['Đồ ngọt nữa hả, nghe là thấy thèm giùm luôn. Lâu lâu tự thưởng cũng vui ha.']]],
      other: ['Nghe cũng hấp dẫn đó. Món đó bạn ăn ở nhà hay mua ngoài?', 'Ồ, món đó có gì mà bạn mê vậy?'] },
    hoc: { on: 'di hoc|hoc ve|o truong|di thi|sap thi|kiem tra|bai tap nhieu|hoc hanh',
      say: ['Chuyện học hả, kể nghe coi. Dạo này học có căng không?'],
      next: [['cang|met|kho|nhieu|ap luc|chan', ['Nghe là thấy đuối giùm rồi. Môn nào hành bạn dữ nhất?'], 'mon_hoc'], ['binh thuong|on|khong|de|vui', ['Vậy là đỡ rồi. Có môn nào bạn thấy thích không?'], 'mon_hoc']],
      other: ['Rồi sao nữa, kể tiếp đi. Môn nào làm bạn để ý nhất?'], then: 'mon_hoc' },
    mon_hoc: { other: ['À, môn đó ha. Bạn kẹt ở phần nào, hay tại thầy cô giảng nhanh quá?', 'Ra là môn đó. Bạn thích hay sợ nó hơn?'] },
    lam: { on: 'di lam|tan lam|tang ca|sep|cong viec|dong nghiep',
      say: ['Đi làm chắc cũng nhiều chuyện ha. Nay công việc sao rồi?'],
      next: [['met|cang|ap luc|chan|buc|tang ca|nhieu', ['Cực cho bạn ghê. Mệt vì việc nhiều hay vì người ta làm mình bực?']], ['on|binh thuong|vui|tot', ['Nghe ổn áp đó. Có chuyện gì vui ở chỗ làm không?']]],
      other: ['Vậy hả. Rồi lúc đó bạn làm sao?'] },
    ngu: { on: 'mat ngu|khong ngu duoc|chua ngu|thuc khuya|buon ngu',
      say: ['Ủa, chuyện ngủ nghê sao đó? Bạn đang buồn ngủ hay là trằn trọc?'],
      next: [['buon ngu|met|duoi', ['Vậy thì đi ngủ đi nè, chuyện gì mai nói tiếp cũng được.']], ['tran troc|khong ngu duoc|mat ngu|suy nghi', ['Nằm hoài mà mắt cứ mở là khó chịu lắm. Trong đầu đang nghĩ chuyện gì vậy?'], 'tam_su']],
      other: ['Nhớ đừng thức khuya quá nha. Mà sao giờ này còn thức đó?'] },
    game: { on: 'choi game|minecraft ne|lien quan|free fire|roblox|leo rank',
      say: ['Game hả, chủ đề này vui nè. Bạn đang chơi game gì?'],
      other: ['Nghe cuốn đó. Bạn thích chơi một mình hay rủ bạn bè?', 'Ghê nha. Chơi game đó có pha nào nhớ đời không?'] },
    nhac: { on: 'bai hat|nghe bai gi|ca si|thich nhac',
      say: ['Nói tới nhạc nè. Dạo này bạn hay nghe bài gì?'],
      other: ['Bài đó hợp nghe lúc nào nhất, theo bạn?', 'Ồ, bạn thích nó vì giai điệu hay vì lời?'] },
    yeu: { on: 'crush|nguoi yeu|that tinh|chia tay|thich mot nguoi|bi tu choi',
      say: ['Ồ, chuyện tình cảm hả. Đang vui hay đang rầu đó?'],
      next: [['vui|hanh phuc|thich lam', ['Nghe là thấy tim bay bay rồi. Người đó có gì làm bạn thích vậy?']], ['rau|buon|chia tay|that tinh|tu choi|dau', ['Thương bạn ghê, chuyện này đau thiệt. Bạn muốn kể từ đầu không, mình nghe.'], 'tam_su']],
      other: ['Rồi người đó biết bạn nghĩ vậy chưa?'] },
    buon: { on: 'buon|buon qua|chan doi|co don|ap luc|stress|muon khoc|tam su',
      say: ['Sao vậy nè? Có chuyện gì thì cứ kể, mình đang nghe đây.'], then: 'tam_su' },
    tam_su: { next: [['khong co gi|thoi|khong muon noi|bo di', ['Ừ, chưa muốn nói cũng không sao. Khi nào muốn thì mình nghe nha.'], null]],
      other: ['Ừ, mình nghe nè. Rồi sao nữa?', 'Chuyện vậy thì buồn cũng phải thôi. Lúc đó bạn thấy sao?', 'Nghe nặng lòng thiệt. Có ai ngoài đời biết chuyện này chưa?', 'Cảm ơn bạn đã kể. Bạn nghĩ điều gì làm bạn khó chịu nhất trong chuyện đó?'], then: 'tam_su' },
    vui: { on: 'vui qua|dang vui|tin vui|duoc diem cao|dau roi|trung thuong',
      say: ['Ui, nghe có tin vui. Kể liền đi, chuyện gì vậy?'],
      other: ['Đã quá ta! Vậy định ăn mừng sao đây?', 'Chúc mừng nha, xứng đáng đó. Ai là người bạn khoe đầu tiên?'] },
    chan: { on: 'chan qua|dang chan|khong co gi lam|ranh qua|noi chuyen di|noi gi di|tro chuyen',
      say: ['Rảnh thì tám chút đi. Bạn muốn nghe chuyện hay kể mình nghe ngày hôm nay?'],
      next: [['nghe chuyen|ke chuyen|ke di|chuyen di|nghe', ['Ok, ngồi ngay ngắn nha. Có con mèo ngày nào cũng ra đầu hẻm ngồi chờ. Ai cũng tưởng nó chờ chủ. Muốn biết nó chờ gì không?'], 'meo'], ['ke|hom nay|ngay', ['Mình hóng đây. Hôm nay có gì đáng nhớ nhất?'], 'tam_su']],
      other: ['Vậy đổi món nha: bạn thích biển hay núi hơn?'], then: 'bien' },
    meo: { next: [['co|muon|ke|tiep|gi|sao|u|uh', ['Nó chờ xe cá của cô Tư đi ngang. Chủ nó biết được thì dỗi nguyên buổi chiều, còn nó vẫn ngủ ngon lành. Bạn có nuôi con gì không?'], 'thu']], other: ['Thôi để dành đoạn kết, khi nào muốn nghe thì nhắn "kể tiếp" nha.'], then: 'meo' },
    thu: { on: 'con meo|con cho|thu cung|nuoi meo|nuoi cho', say: ['Nhà bạn nuôi bé nào hả? Kể nghe với.'], other: ['Nghe cưng ghê. Bé đó có tật gì mắc cười không?', 'Vậy ở nhà ai chiều nó nhất?'] },
    bien: { next: [['bien', ['Biển ha, nghe sóng với ăn hải sản là hết sảy. Bạn đi biển lần gần nhất hồi nào?']], ['nui|rung', ['Núi thì mát mẻ, sáng ngắm mây thích lắm. Bạn thích đi với ai?']]], other: ['Cũng được ha. Nếu được đi đâu đó ngay bây giờ thì bạn chọn đâu?'] },
  };
  let flow = null, lastLine = '', myName = '';
  try { myName = localStorage.getItem('jb-name') || ''; } catch {}
  const pick = list => {
    const rest = list.filter(x => x !== lastLine);
    const pool = rest.length ? rest : list;
    return lastLine = pool[Math.floor(Math.random() * pool.length)];
  };
  const talk = q => {
    const t = norm(q);
    // câu nói về việc muốn chết hoặc tự làm đau: luôn trả lời nghiêm túc, không đùa
    if (has2(t, 'tu tu|tu sat|muon chet|khong muon song|chang muon song|ket thuc cuoc doi|tu lam dau|rach tay') && !has2(t, '(doi|met|nong|lanh|buon ngu|tuc|so|cuoi) muon chet')) {
      flow = 'tam_su';
      return 'Mình rất lo khi nghe bạn nói vậy. Bạn quan trọng, và bạn không nên ở một mình lúc này.\nHãy gọi hoặc nhắn ngay cho một người bạn tin tưởng và nhờ họ đến với bạn. Nếu đang nguy hiểm, gọi 115. Nếu bạn dưới 18 tuổi, gọi 111.\nBạn đang ở một mình không?';
    }
    // nhớ tên
    const n = q.match(/(?:mình|tôi|tui|em|anh|chị) tên (?:là )?([\p{L} ]{1,20})/iu) || q.match(/^tên (?:mình|tôi|tui|em) là ([\p{L} ]{1,20})/iu);
    if (n && !/ (gì|chi) *$/i.test(' ' + n[1])) {
      myName = n[1].trim();
      try { localStorage.setItem('jb-name', myName); } catch {}
      return `Chào ${myName} nha, mình nhớ tên bạn rồi. Hôm nay của bạn sao rồi?`;
    }
    if (has2(t, 'ten minh la gi|ten toi la gi|minh ten gi|toi ten gi|nho ten minh khong'))
      return myName ? `Bạn tên ${myName} chứ gì, mình nhớ mà.` : 'Bạn chưa nói tên cho mình nghe. Bạn tên gì vậy?';
    // hỏi về chức năng của web thì để phần hỗ trợ trả lời
    if (has2(t, 'treo voice|afk|shortcut|shortcuts|kho anh|keyframe|timeline|rich presence|giao dien|tai khoan|cong dong|mui gio|dang nhap|nhat ky|hinh nen|anh nen|nut|the')
        && has2(t, 'bat|tat|cach|lam sao|o dau|la gi|loi|xoa|them|doi')) { flow = null; return null; }
    // đang nói dở một chuyện
    const cur = CHAT[flow];
    for (const [keys, replies, to] of cur?.next || [])
      if (has2(t, keys)) { flow = to || null; return pick(replies); }
    // bắt đầu chuyện mới
    for (const [id, c] of Object.entries(CHAT))
      if (c.on && id !== flow && has2(t, c.on)) { flow = c.next ? id : c.then || id; return pick(c.say); }
    // câu đệm ngắn
    if (has2(t, 'haha|hihi|hehe|kkk')) return pick(['Cười vậy là vui rồi ha.', 'Haha, có gì vui kể nghe ké với.']);
    if (has2(t, 'vay ha|that ha|vay a')) return pick(['Ừa đó. Còn bạn thấy sao?', 'Thiệt mà. Bạn nghĩ sao?']);
    if (has2(t, 'tam biet|bye|ngu ngon|cam on|may gio|thu may')) { flow = null; return null; }
    if (cur?.other) { flow = cur.then || null; return pick(cur.other); }
    return null;
  };

  document.body.insertAdjacentHTML('beforeend', `<style>
#jb-btn{position:fixed;right:16px;bottom:16px;z-index:8;width:52px;height:52px;border-radius:50%;border:0;background:#fff;color:#000;font-size:22px;cursor:pointer}
#jb-btn{justify-content:center;padding:0}
#jb{position:fixed;right:16px;bottom:80px;z-index:10;width:min(320px,calc(100vw - 32px));height:min(420px,70vh);display:flex;flex-direction:column;background:#0e0e10;color:#fff;border:1px solid #26262a;border-radius:18px;overflow:hidden}
#jb[hidden]{display:none}#jb header{padding:12px 16px;border-bottom:1px solid #26262a;font-weight:600}#jb-log{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
#jb-log div{white-space:pre-line;margin:0;max-width:85%;padding:8px 12px;border-radius:14px;background:#1a1a1d;align-self:flex-start}#jb-log .me2{align-self:flex-end;background:#fff;color:#000}
#jb form{display:flex;gap:8px;padding:10px}#jb input{flex:1;min-width:0;margin:0;background:#1a1a1d;color:#fff;border:1px solid #26262a;border-radius:12px;padding:10px}
@media(max-width:700px){#jb-btn{bottom:76px}#jb{bottom:140px;height:min(380px,55vh)}}
#jb-btn img{width:100%;height:100%;border-radius:50%}#jb header{display:flex;gap:10px;align-items:center}#jb header img{width:32px;height:32px;border-radius:50%}
#jb-log .row2{display:flex;gap:8px;align-items:flex-end;background:none;padding:0;max-width:100%}#jb-log .row2 img{width:26px;height:26px;border-radius:50%;flex:none}
#jb-log>*{animation:jb-in .3s ease both}@keyframes jb-in{from{opacity:0;transform:translateY(8px)}}
#jb-log .dots{display:flex;gap:4px;padding:13px 14px}.dots span{width:6px;height:6px;border-radius:50%;background:#8d8d94;animation:jb-dot 1.2s infinite}.dots span:nth-child(2){animation-delay:.15s}.dots span:nth-child(3){animation-delay:.3s}
@keyframes jb-dot{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-4px);opacity:1}}
/* viền sáng xoay quanh avatar, vòng tỏa nhẹ */
#jb-btn::before{content:"";position:absolute;inset:-3px;z-index:-1;border-radius:50%;background:conic-gradient(#a78bfa,#f0abfc,#67e8f9,#a78bfa);animation:jb-spin 3s linear infinite}
#jb-btn::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:2px solid #a78bfa;pointer-events:none;animation:jb-ping 2.4s ease-out infinite}
@keyframes jb-spin{to{rotate:1turn}}@keyframes jb-ping{from{opacity:.8}70%,to{opacity:0;scale:1.45}}
/* khung chat bung ra và thu lại */
#jb{transform-origin:bottom right;animation:jb-open .45s cubic-bezier(.34,1.56,.64,1);box-shadow:0 18px 50px #000a,0 0 28px #a78bfa30}
#jb.out{animation:jb-open .22s ease-in reverse forwards;pointer-events:none}
@keyframes jb-open{from{opacity:0;transform:translateY(24px) scale(.6)}}
/* tin nhắn nảy vào từ đúng phía */
#jb-log>*{transform-origin:bottom left;animation:jb-pop .45s cubic-bezier(.34,1.56,.64,1) both}#jb-log>.me2{transform-origin:bottom right}
@keyframes jb-pop{from{opacity:0;transform:translateY(14px) scale(.7)}}
#jb-log .reply{animation:jb-pop .4s cubic-bezier(.34,1.56,.64,1)}
#jb-log .dots{background:linear-gradient(100deg,#1a1a1d 30%,#35294f 50%,#1a1a1d 70%);background-size:220% 100%;animation:jb-shine 1.4s linear infinite}.dots span{background:#c4b5fd}
@keyframes jb-shine{from{background-position:120% 0}to{background-position:-100% 0}}
#jb-log .row2.mine{align-self:flex-end;justify-content:flex-end;transform-origin:bottom right}#jb-log .row2 img{object-fit:cover}
#jb header small{margin-left:auto;font-weight:400;font-size:11px;color:#8d8d94}
</style><button id="jb-btn" aria-label="Hỏi July"><img src="${AVA}" alt=""></button>
<div id="jb" hidden><header><img src="${AVA}" alt="">Hỏi July<small id="jb-st" role="status"></small></header><div id="jb-log"></div><form><input placeholder="Nhập câu hỏi..." aria-label="Câu hỏi"></form></div>`);
  const box = document.getElementById('jb'), logBox = document.getElementById('jb-log'), input = box.querySelector('input');
  const say = (text, mine) => {
    const d = document.createElement('div');
    d.textContent = text; if (mine) d.className = 'me2';
    let node = d;
    if (!mine) {
      node = document.createElement('div'); node.className = 'row2';
      const img = document.createElement('img'); img.src = AVA; img.alt = '';
      node.append(img, d);
    }
    if (mine) { // avatar tài khoản đang dùng, lấy từ trang
      node = document.createElement('div'); node.className = 'row2 mine';
      const img = document.createElement('img'); img.alt = '';
      img.src = document.getElementById('me')?.getAttribute('src') || document.getElementById('avatar')?.getAttribute('src')
        || 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#444"/><circle cx="12" cy="9" r="4" fill="#fff"/><path d="M4 22c0-10 16-10 16 0z" fill="#fff"/></svg>');
      node.append(d, img);
    }
    logBox.append(node); logBox.scrollTop = logBox.scrollHeight;
    return node;
  };
  // bot "đang suy nghĩ": hiện 3 chấm, rồi thay bằng câu trả lời
  let readyAt = 0, pending = 0;
  const status = () => { document.getElementById('jb-st').textContent = pending ? 'đang suy nghĩ…' : ''; };
  const think = text => {
    const node = say('', false), bubble = node.lastChild;
    bubble.className = 'dots';
    bubble.setAttribute('aria-label', 'July đang suy nghĩ');
    bubble.append(...[1, 2, 3].map(() => document.createElement('span')));
    logBox.scrollTop = logBox.scrollHeight;
    // câu dài nghĩ lâu hơn một chút; trả lời theo đúng thứ tự hỏi
    const wait = 2200 + Math.min(text.length * 15, 1800) + Math.random() * 800; // khoảng 2,2–4,8 giây
    pending++; status();
    readyAt = Math.max(Date.now() + wait, readyAt + 900);
    setTimeout(() => {
      bubble.className = 'reply';
      pending--; status();
      bubble.removeAttribute('aria-label');
      bubble.textContent = text;
      logBox.scrollTop = logBox.scrollHeight;
    }, readyAt - Date.now());
  };
  let closing;
  document.getElementById('jb-btn').onclick = () => {
    clearTimeout(closing);
    if (box.hidden || box.classList.contains('out')) { box.classList.remove('out'); box.hidden = false; input.focus(); if (!logBox.children.length) think(myName ? `${myName} quay lại rồi nè. Hôm nay sao rồi?` : 'Chào bạn, mình là July. Hôm nay của bạn thế nào?'); }
    else { box.classList.add('out'); closing = setTimeout(() => { box.hidden = true; box.classList.remove('out'); }, 220); }
  };
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const q = input.value.trim().slice(0, 200);
    if (!q) return;
    say(q, true); input.value = '';
    const a = talk(q) || answer(q);
    if (a) think(a);
  };
})();
