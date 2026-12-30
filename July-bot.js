(() => {
  const AVA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAABAYklEQVR42u1dd3wVVdo+Z870W1NBCCWEUBcWFOklDekiVXZdUWyIoqvu5+qCrusquDbctcuioqwFxK4ISkgIvVhWVwmk0UtIuXPnTp8z5/tjIIYk9CSQcN8fPzaLN3PvnfPMW563wYhcCaISlXMVKnoLonI+Ql/i358QUuPv6j/UEAhh9R+q/x0F0KUClyqBEEIIEUIIUTTNQAgpxJxOMTvH/gdbhBDbtjB2MMbVL+hKFEDNCjGOQwAACFEMw7AsAykGAAoAhziWLEckSTl6tMw0zZKS3RRF6bpeUFBY59VSUzvyPO84TnJye5ZlExLiPR6Pz+etfkHTtCzLwtgBAFBU88dT8wSQ4ziO40AIGYbheR5SDADA0JWysrL9+w8UFZXs2lWwe8/ugwcPHThwUJbl8vIKx3F0XT3D6/O8SFFUXFysz+dr3bpVq1aXtW/XvlOn1JSU5KSk1vHx8V6fBwBAHEvXdcuyCCEURVFUM/Q4YbOJwgghjuMQQmiaFgSBQhwAuOzo0YKCwp9++mnrtu0//7xjz569FRUVhqFVfX2aZmkaMQzjmrMz9IFcs2VZlm1j2zYBOPZ6jhNiY2PbtWvbvXvXvlf26dGjR2pqx/iEBACQgw1N02zbhhBSFNVs1FKTB5CLGwAAy7K8IABAq4qUn78zL2/9ho2bvv/+h3379pumDgCAEHEcx7IsQogQgjG2bds0LYztKufmDH2gqpchRLMsQ9M0QghCiDE2TdMwDEIwAIBl+TZtknr37jVo4IChQwd36dJZ9AQAsHVNM00TANAMkNSEAeTaKYZhRI8HAHT40IEffvjvypVf561bn79zp6Yq7hHyPI8QchzHMIyqowUAiqInEPAnJiYGAoH27duxDJPaqSNN0xzLdeyYUuc7FhYWGaZh23bBrkLTsnbv3iNJUmlpqSSFVVVx9ZALU47jKIrCGOu67sJXED1dOnceOmTwyJFX9er125aXtQYAq4piWVaTtm5ND0CuyoEQejweCnGSVL5ly9b33lu2Zk3O3r37AHAoivZ4PDRNY4xVVbVtEwBA02xiYkJycnJKSoeePXt07JiSlJTUskVCIBDgeZ5muBO1jn0GLqNjW4au65IkHT5ydP/+/YWFRT/++FNRUXFJSUlp6dGq9xVFESFk27aiKI5jA0C1bdsmIyP9d7+b2q9f30AgzsGGoiiun9TkFFJTApBrdxiGET0+B9vffffdJ59+/tFHn+Tn7yQEsywviiKEUNd1TVNcj6RDhw49enS7ss8Vffv2Te6Q3CIxgeUEACgAsIMty7Ixxq4mc5mgGr5OnaRR1UtczYEQYhiaQgwACADHNLQjpUdLiku2bt26bfu3P/30S3Fxset1CYKH53lCiKqqpqlDiLp06Txx4jXXjB93+eWXU4hWFdmyLNcaRgFU/9DheZ7jvaHKstWr17z55ls5ubmaptI06/F4KIpSVdU9pxYtWvbu3SsjPW3o0MFdunQJBIMAIEAswzAsy3Id7WqEzXkd1nEC8lduiaIohmE4jgOQAQBLoVB+fn5e3vo1Obnff//DkSOHXWSLoug4jqIotm0KgpieljZjxg1ZWRnBmHhDj+i63lRgdLEDyIWOIAgs5zl4YN/7S5ct/Peinfn5AACv18+yrK7rqhoBALRunZSRkZ6WNjQzI71t2zaQYoljaJpu23aVdWicIzlOPjkQQpqmBYGHFEccc+/efdlrcnJz89asyTlwYD8AQBS9PM+bphmJhAEAnbt0ue3WW6ZdO7VV6zamoWiadvHD6OIFUHXo7C4pevW1hUuWvHPw4AGEGJ/PRwiJRCIYWz5fYHhWxrirx2Skp7dt1wEAYhqqYRiO4zQmaE4LJoqiOI5jOREAuHdP8ZqcnM8/+/Kb1WtkWUKI8Xq9EEJZljG2WrVqff31190+87b2ySkXP4wuUgDZts2yrCD6d5cUvfbav994c3Fp6RFX81uW5T6v3bp1nzJl0pTJk7r/phsAyNAVwzAu5ti4inHgOI7jPQDgn//3ywfLP/zggw9/+eVnV6cyDOPa4sTEFjfNuHHmzFvbJ6doatg0TZqmowA6vWCMKYry+gIV5eUvvvjSSy+/UlpayvGiKAimaSqKzLF8ZlbGTTfdkJWZGQjG2ZamqiohAKEmE8IQQjB2IASiKNKMIIXKV2dnv/HGW9mr1xim7vH4WJZVNc3Q1cTExDvvmDV79p2xcXERWXIcp4rtjAKobpsVCAQwdha/9fYTTzxVVFToah0XOqLoGT161D1/vGvQoIEAQlWJNHUSpRqV5QWEbNiw8Z//emHFiq9UVTkGI1U1DC0lpeNf/vLnG2+YjhAlSdJFZdEuFgBhbLMsxwu+tblrHnt8fnZ2Nk2zPp/XsuxIJCwI4k0zbrz1tpt/27MnAUQOh5sHjVvDtPn8fgjgf3/88d8LX3/jzcWapnq9foahZTli22ZmZubDD80Zlpaha7JpGgjRUQBVUzzB2KOlR+bN/8crryw0TT0QiAEASFIlw3Djx4+97757BwwYhG1dURQ3VAbNUVyKwePxIJrftGnDggXPffrpF5ZlVN0NluVnzbpt7pwHExJbSKGKi0EVXWAAYYxZluUF3+efffqn//tzQcEuV3XLsmzbZtqwtIcempOZleVgU5bl5prQrtOu+Xw+CrHZq1c//vj83LW5NM36fD7XlKemdnr2mafGXT1e12TTNC+sV3Qhz8O2bb8/EIkos2bdPn78xOLikpiYOAhBZWV5+/Ztlyx5a3X2yszMtLBUoSgKTdOXAnpc00zTtKIoYakiMzNtdfbKJUveat++bWVlOYQgJiauuLhk/PiJs2bdHokofn/Atu1LTgMdN/mxOTnZM2feUVCwy+cLIIRCoRBC1N13zZ4z98H4+EQ5XEkIudjijkbW0BBCnz+mrKx0/rx/PP/Cixg7wWAQYyzLUmpqp9deezk9PVMOV7jIuyQ0kGu2vF7/008/OXrU2KKi4piYOMdxQqGK/v36fvPNVwuee87rEaVQuZtpApewIIQoipJC5V6PuOC557755qv+/fqGQhWO48TExBUVFY8eNfbpp590SXmMcfPXQLZtBwKBw4dL75x990cffSSKXpZlZTlMUdScvzzwwAP3C6IghUJNK6HYiKFGUFO1J598ev4TTzqO4/P5TdNU1cjEiRNfevH5li0TJUlqZL6xUQFk23YgGL9ly8brr59RULArEIgBgEhSqHPnzi+++HxW1lVKJIQxvsS1zqmVN0LI4w2uXv317Nl379y5MxAIAgAlqTI1tdOSJW/26zdQCpU1JoaoRnuAHMcJBOOXLn0vK2tkUVFxMBhrWZYkhaZOnbIuLycrK1MKlV3iHs+ZWDRCiBQqy8rKXJeXM3XqFEkKWZYVDMYWFRVnZY1cuvS9QDDepQOaD4DcVKLX55s/7/Fp035v29jv90ciEcfBzz779NL33/X7fVKokqbpqNk6vcmAkKZpKVTp9/uWvv/us88+7Tg4Eon4/X7bxtOm/X7+vMe9Ph9FUW6k0uRNmOM4NE3TDHvvvfe99NIrXq+fpulQqKJNmzZvvvF6ZtbwsFTejLnBBr2xhBB/IC579Tczbrp53759wWCsbduRSPjOO2c999wC2zJt227oG9uwAHIczDCcjfG11/5+xYoVfn8QQihJlYMGDVqy5K3k5PahygqGYaJoOGexLCsYE1tSsvv662/YsGFDIBBDCAmHQ6NHj1669F0aIcsyKKoBvYIGhKeDMcNwGOMpk69dsWKF+90kqfIP11331VdftElqLYUqo+g5T2EYRgpVtklq/dVXX/zhuuskqZIQEgjErFixYsrkazHGDMM5DRneNxSAMMYMy2GMJ02+duWqVcFgLMa2LEv33nPP4sWvMzRSVeXiLHBpckLTtKoqDI0WL3793nvukWUJYzsYjF25atUkF0Ms13AUUYMAyHEwy3IYO5MmX7tq1arjtlmeN++xBc89p6qqWzoePft6jM4sy1JVdcFzz82b91gkItu2HQzGrjqGIYdlOcfBTQNAjuO4lmvS5Kkuetya3/nz5s2Z85AUKnf7GaKnXs8HSVEQAilUPmfOQ/PnzYtEwqZpHsfQ1GO2rAHisnp2oh3HQTTtOGTycd1jmqbjOAtfe/n66dPDUgWiKBCN1RtOCMGO4w/ELnn77dtm3kFRFMuyoVDFiBEjli9fSlEQ13dcVp8AcpsfWJYbP37iiq++qooq33578fXX39DIDOmlLC7jv2TJW9On31jFm4weNerTTz8yTcNtF6k36zlnzoP1CCCP13f3Xfe8+957gUAMxnYkIs+f9/ids2dLofIoehrTnGlqpG+/ARzLfLXyK5qmBcHzv//9VF5WMf6a8aZhXIwAsm3bH4ibP3/+k089FQgEHYdEIuF58x6bM+ehsFQRRU/jY0jX1KzhI1iWXrlyJctygiCsX7+eYdis4SM0NVJfhqx+TJirM5cufW/atOt8Ph9CKBSqvOeePz733D+lUHkT6pdoXu4QwdgJBOPuvfeef/7zX8FgDMZYluX333/n2mt/V18eRT0ACGPs8/m3btuWlTUSY8xxfChUcd3vf7/4rTc0VYUQRNFzATFECBBE8cYbbnrn3XeDwVjD0BFCq1ev7HvllbIcPn8y5XwB5DgOw7BSWBoyOKO4pNjnC4RCFQMHDli18kuaRm7bTfQgL6C4bUO2jUeMHLNx46ZgMFaWpQ7JHdatXxPwByzLPM8DqofTZTl+1qy7Cgp3+Xx+RZGTkpLe+c/bHM+ZphlFz8XgDJmmyfHcO/95OykpSVFkn89fULhr1qy7WI6vh+ufp+vj88c++8yzH3/8cSAQ43YILF68qH1ye1VRolzzRSIIIVVR2ie3X7x4EULINM1AIObjjz9+9plnff7Y86zJP3cThjH2+QNrc9eOGDmWYWiapiUp9OwzT9/3p/8LVR6NZkkvNrEsKxiTsODZZ/70f/cHAkHbti3LXrXyi2Fpw+SwdM5P+zkCiBCCEK2oysABw4pLSnw+XyhUMWXy5GXL3g+HQ1Hdc3EKxtjvD06dOu2D5cuDwVhZljskJ2/ctNYjejC2zy3Woc75owiib+7cRwoKd7nlhZ06dX7xped1XYvGXBetQAh1XXvxpec7dersFjEWFO6aO/cRQfSdc7r+XABk23YgGPvF558uWrTI5wtYlgkhePnl5xMTEw1DjzrOF7NDbRh6YmLiyy8/DyGwLNPnCyxatOiLzz8NBM/RGTrrwyaEsCx7tPTIfffdjxCNEIpE5Dl/eSAz8yqpsjLKOF/kQtO0VFmZmXnVnL88EInICCGE6Pvuu/9o6RGWZc+hFP+sAYQxFkT/vHlPFBQWeL2+cFjq27ffAw/cr0RCNBNFT1PAEEMrkdADD9zft2+/cFjyen0FhQXz5j0hiP5zMGRn50RjjL1e/7r160aOGEMzDABQ17Vvvl4xbFiaLEtR37kJedM+X2Dt2tzhV43meQEAYlvWylVfDhk8JBI5O3r67DQQBaHjOI8++rhhGgzDRiLh2bPvSEvPikZeTY4ZCodDaelZs2ffEYmEGYY1TOPRRx93HIc6yxjoLDSQ6zu/8frrN99yWyAQo6pK2zZtN29Z7xHFcw4Co3Kh5DgRo/bvN3jvvr2i6JGkytcXLbzp5pul0FlUT1Bn/n4sy1ZWlM+b9yTDcC6eHn304fj4RNM0ouhpiiG9aRrx8YmPPvqwG38xDDdv3pOVFeVn5U2fKYBc3/mFF14qLinyer3hsDRkyJBp06bJ4Wjk1YQjMjlcOW3atCFDhoTDktfrLS4peuGFl87Kmz4jE0YIYRj28OHDfa4cKMsywzCWZaz48rO0tPSz9bmicrF5016vPzc3Z/SYqxmGsyzL5/Nt37axZcuWlmWeiWGhzvBtON7zyqsLy8pKPR4xEgmPGTMmI3N4FD3NwJuORMIZmcPHjBkTiYQ9HrGsrPSVVxdyvOcMldDpNZDr/Rw6dLhvv0HhcBghmjjOmjWrrujTR1OVKO/c1MVxHEH0fLt9e0bGCEhRGNt+v3/rlg2XXdbSNE+vhKgzUT8sJ77yysLS0iOi6FEU+cYbp/frP0iJyFH0NAOhKEqJyP36D7rxxunuMO7S0iOvvLKQ5cQzUUKn0UCEEIZhKioqL7+if2VlJU3ThDibN63r2rWrpqlRADUfJSSIO3bs6D9gCISUbdsxMTHffbs5NjbGsqxTKyHqDLwf7/vvLzt8+KAoiooijxo1svtveqhR49W8lJCqKt1/02PUqJGKIouiePjwwfffX8bx3tMqodNoIAihaVr9+g0uLinhed62rezVK/v37+/m4aK3vnmFY77NmzdnZo2kaUbX9Q7JyVu2rGdZ5tSc0Km0iG1j0eNbnZ1dUFjg9XoVRU5LGzZg4EAlip7mGI4pEXnAwIFpacMURfZ6vQWFBauzs0WPz7bxOQLIbaV+/fW33P4QQOAtt8yAAJLo/W6OQgCAAN5yywxAICEEAPL6629h26YoeC4mzHEcUfR8//33Q4dlIkRrmtYpNXXz5jyaphttgGNUGlkghLZt9+8/dFdBgSAIGNt5a7N79+59CpeXOoVnjmju408+0zSVZVmMralTJ/sDcZZlRW90cxXLsvyBuKlTJ2NssSyraerHn3yG6FPNhTmpBoIQWrY9oP/QgsJClmVpGm3amJfaKdXQ9WjqtNlaMUI4ni/YVTBg4FDbxqZppnbsuGlzHnNys0OdzCcXRM+WzVt37trl8Xg0TcnMSO/arZumqhcEPe6Y6TrlIrGnF/8nPEMTpqlq127dMjPSNU3xeDw7d+3asnmrIJ40s0Gd5HYACNH77y9zHJuiKELIuKvHQogu0J0gNE17PGJt8XhEhmGq9r1fQPwwDHOyT9i0IlYCAIRo3NVj3WlPjmO///4yCNHJnoI6TBghhKZpSZL69h18+MgRCGFsbOyWzXmJiYmn5SUbQiiKkiTp8OHDFIWqP80QQsfB8fHxcXFx7labC6V7EEJlZeXl5WV1fUKnVatWPp+3ccZ+18vXYRimtLS0X/+hFRUVhJCWLVps3bo+EAjYdh1lg3Rd7jPheOG73Lx9+/cHAoFQqCIrK71N2+QLMiQKY+zxBpYtW37jjJt9vkB1RUrTdDgc+vujf3v4r49cwPFnGGOvL+b115959O+P+f3B6s0xCFGyLH/80QfXTLgmLDWNql8Ioa7rbdomZ2WlL1nyn2Awdt/+/d99/9+RI0eY4TBC8PQmjBAHQnrlylWEHHus09LTjtEEUbk0wnkASFp6mosnQvDKlasgpAlxzsgHomlaU6R16zYgRGuanpjQMjNjmGloCEWTX5eEIESZhpaZMSwxoaWm6QjR69Zt0JS6F0lRtekfnhd25O/Mz88XRY+uq1dc0atNUlvDiBY+XzL6B0LDMNoktb3iil66roqiJz8/f0f+Tp4XantydQAI0Vxe3npNU90AJz09jUJsU/EBo1Iv4jgOhdj09DQ3wNQ0NS9vfZ2MIlUbfYTgDRs2AgAty+Y4YejQIQ42osUbl5RQFOVgY+jQIRwnWJYNANywYWOVT3wqADEMU1Fe9v0PP7Isp2lqSkqHrl0763p0ZMIlByBd17t27ZyS0kHTVJblvv/hx4rystpjn6haDhC/a1fB3r17eZ63bbN7t67+QPDCLpaOygUR27b9gWD3bl1t2+R5fu/evbt2FfA8X8OK1QQQpJgff/zJsgyXtOhz5RUAoKaYfnccB9ctzvn9+vmuLHHX557kozn1danz91kJIQCgPldeAY4tczF+/PEnSDE1rkzXIgDAtm3bwbFNg2y/fn2J0yQnrXq9XkihOrIchKiqetpHwuPxUIiuM0miKso5P1GEEI7jGJar68oQEEdRlDO/FMuyLMfXeSniYFVRz4e5oyiKOFa/fn1p+lgItW3b9pm3gxp0IF2DADB05ZdfdkCIDMNISEhI6dChKXYuUxTcuHGTJIURjarfXoc4HMv26XPFKaqa3NTE1m3bK8rLaZqu/ioCCKKoK664XBAEjJ2zvSuEEJpmSkp2FxYW0vSJpaIQONgRRbFPn8vP/FJ79uwtKCygUe1L4UAg0Lt3r/PRQ27vc0qHDgkJCZWVlRCiX37ZYehKDTqQrv6ZGIY5Wla2Z89ejuMMw0hObteiRWKTY4Dcm3v33fd99/13FEVX3UQ3wIyPT/zxv9tiYmLqzOxUKYkH//Lw2twchJgqm+X+Os8LP3y/tUOHDrZ91rfFcRyO4/bv3z9m7HgAamhHCIDDMOz27Ru7deumqafpeHEchxfEhx7+27JlyxBiMf7VSaVp2rbNu+++e+CgoeeT4YEQWpbVokVicnK7w4cPcxy3Z8/eo2VlCfHx1VOiNQF04MDBsvIKnud0XU1JSWFYXtO0plgBLYoiRdFer7c6gEzT9Hg8Z3LwoiBQFOX1eqsDCGMsisI5P04IIUWJDBkyePDgwZs3bxFFT3UN4e7U+ebr7J49L3ecU+2yIITwPLd/355169bzvMgwteveuRtv+AM+b/LFcRyG5VNSUjZu3MiybFl5xYEDB1tddln1hkOq2qsJhZiiomLT1F3E9OzZAwCqiRawOieXRvj1kwnGmGHFCROusW2rxrtgjCGkvlq5yrb006oflvPk5uYdOnSQYRjXZXYFQqgokX79+vbo0eP8+4YJIQBQPXv2cNFvmnpRUTGFGMchdUZhBABq164Ct4QeQtSpU0dAMIRRBqg++RXLVMeNHR0TE1ejcdhxHI7jt237tqCgQBCEOjOX1c7K+ezzL+u0O4Q4U6dMphnuDOPNU1oxChDcqVNHCN1InOzaVQAAVd34UtXfGxCnpKTEfVB4XkhKSnIcK5oBq18AaZrWMTU1IyNN109wdNyoKhwOZWfn0IxwsuMnhPA8v3fv7ry89Sx7AivjVmK0bNlq9OgRplEPmwIgBI5jJSUl8bzgmvKSkhJATthXR50IXuvgwUMAQNu2gwF/YmKCZUVHj9W/QEhNnTKpdnkMIQRCuOKrlQ4+6ZoRjB2WE3Ny844cOcRxXHUHAyHKNPVRI69KatNe1+sh9IEQWpadmJgQDPht2wYAHjx4iBCrDgC5sassRw4ePMQwjGma7q9dwEq/ZqyEdC2SmZneoUOKpmnVu64cx2FZfsuWbcXFRTzP1+l9QggIwZ/XZb8chyBET712MqmnBc1u3OCqEtM0GYY5ePCQLEcQ+pVbpqp/MUVRZFlGiMYYB4NBl+2IHnl9qx9oGGZcfMtxY0fbtklR6EQGga2oKMvJWcuwQm3WmxAiCPzePbvXrdtQw35RFKVpavfuvxk8aKCmReorcMbYEQQhGAxijBGiZVlWlBN8c+oEEuhoWXl5BcMwADjt27ejEBet4mggJeRgc/Lka1iWq4ESQgAAcMWKVcSpQ/e7QVz2mtzS0sM8f4L9oigKY3vSxPFeX4xl1Vvu0nEcCnHt27cDwGEYpry84ujRsurEAVX90TAMk5BjBCvDMFHj1ZCutNKnz5WXX355jSk5biy2cdOmPXt317ZiEELiuPYL1rBvlmV5vf4JE8aflgU4B5XpJuEhBIQ4hmGCk/hAzO49ezRNRYgGAKSmprq1sdHzbgixbcwL3kmTrnEcXCMW4zi2tPTI2rXrWE6sbgFc+7V7d/H69Rs57gT7hRDSdXXo0MHdunev77lNBACYmpoKAECI1jR19549CNWpgcAJy02Z6N6ChieErh43JhiMrUEIuUezYsVKcCIVdMx+ZeeWlZXWiL9ceE2dOhmdyPLVl1QHQw27dAKADF2v+pll2aj6aWhCKDW1c3r6MF3XalgxluXXr9tw4MC+6kCBEDqO/fkXrv0iNeifNm3ajbgqy9AjDdD7QFiWrRMkJ5gwAKiCgsKqnzt2TAEgGsM3cERGuYRQzVCL47iDhw6uW7+B449ZMUKIIAglxUUbNtRhvyzLGDNmVMvLknTdrN8jgxACgDt2TKlKahUUFFZPcDVemqJ5dI83BCGUnJys1zGygqxYsfJE+yWszs4pLy+rYb8wxjTNTp0y0XHsxn/eGw1AhGVZj8fj8Yi1/nguzVn3LiGUkNhq7JhRVSWgVVaMYbi1a9cfOXzQXTxAUZSDrc8/X1HDfrmmsHevXv3799fUC7DomG6spw3t27evMhRCFKrNNCQlJfn9vkuQc6IoynGsyZMnvvraouqEkJvw2rdv78aNmydMmCBJlaJHLCoq2rhxUw375c4/mDT5GkH0XZD+7sZ4P4yxx+ufN+/JNxcvrtHfjhCSZWn5B0snTZ7UVLrH69mVVpUr+17Zu3ev7du3V68QcvPqq1evmTBxMsaYYYScnLWVleXV2+/dCqdgMOaa8eNsS7sglcfRUo0LTgjZguCbNLEmIeQ4DkXRGzZsjMiVLMM4jv3VylW17Zeua+npaZ06dVFVtZkDyP165+blkdNd9swdD0IcN+l9itc4jmMYeuPwqBRF2ZZ29dVjAoEY0zSrA4jn+V0FhTt37vL4/Pv37duyZRvL1pFcunbqZHjhuh4a440JAQBQHMe5x1P7BZqmnWz0h/u8qYp6sovzPH8yH7X2vyFERSJKOCyfjCwhBNA0FYlEDh86ghDdCNEhRVGqqnbq3CUtbaiun1A9TNNI05QtW7dBSG/ZsvXw4UPsibSQpmkdOqRkZWXoWuRCdc5Q1cJ9JzW1Y9XPhYVF9dcRRgAAsXGxJ6EZwO7de05eO0sAgLt37wa1OFD39XFxsQDU1CgQUizLAECq/7ObMJak0I4d+Yjm6mzCchzMsnx+/s6S3btrN9E13ANGUag2IeTK1i3bAAB569YTcsI+SoSQbZtXjxsTF9/SMMwGYuzc7rDCwiIAjtWRpaZ2rPq5pgbiqj3NpmnW30AgCABJbt+u6tSrfT4HQionN8/Bdd8Cl/LPW7cBQlTjON38Xdu2bQA5IfnsEIJoOhgM1jnTiBDn3XeXQohILXAQQhyMEc0ten2xYTSeT4oQpWtKVlZGu3btqxNCjkMgRD//8othqN99+z2EVPU7gDFmOX7KlImnqD6rr+Orblu5E1U+VfuZdqUeSwIoCjqO2b17N46rWeOCsSOKnnXr1n399df+QJxhGFUl4hhjwzB8/thPP/1827ZtHo+nRvmmaZoJCQmpHTua5gntB8RxIGTatm1TW2lhjD0e3yeffvbxRx8EYxIcx7Ft27axbdtul08wNvH99955++0lHo/v/JtQz4YQMhJbtBpzIiFU1Sezdcvm4pIShvl1E6Vb/XNlnz5X9LmiEfaWVAdDDRXwqwnD2Grfrp0giG6TUUFBQX1NJYMQ6prerVvXTqmphlGz1wRCCCG8fdZd27dviY1r4ff7BUEQBMHv98fGtdi4Yd0f7/lT7c4ViqIsy+jd+7etkpJqKXAIAOn1254n878Rom66eebiN9/gOD4QjA8E49y/seMsePaZm2+Z2fhsCoSU49iTJ0+gabYKuG6ZaCSivPX2O+GwXL0ZkqIox8FTJk/kOE8DAx0CQAoKCgAAGNuCILZv1w7juvrCACEcx0JIuR/Ssqz6yjC4LWqBYPzVV4/56X8/UtQJusRxHJblDhw4OHz4qFtuvmnEyOEtW7QAABw6fHjFipWvv75Y13WOqxl9QAgJIZMmTUCoDmzZlj5gQL9AIGgYNdW7u61Y140ZN93yyiuvDR02JKl1axvj4uLinJy1O3b8Igget0rQfYtGs2KaqvTv17dXr99+9933ongsBeYWlS5f/nFtjRUXlzBu3GjLbHD2mRDiTpcnBEBIcRwLqt0WuvoZJyTEx8XFHj1aBgC1e/eeehwLhBBlGuqMGTe8+toiRVGqF9VWhay6bjzz7LPPLviXz+cFAMiyTAgWBE9t9LiRS+fOXSdOvEZTa+69oyioaVqnzl2GDRv62Wef+3z+WlV/BCHk9fq2bf9267at1T4k4/KcEMIxY0Z99tkXjZlLtm07EIyfNPGa7du3UdQJ7k6Neg+KogxDmzBhfIeUjg3NvrqDgtwox0VIQsIJnaknMFcej8fn82FsI4RCoZCm1dtcRAgpTVNTOnb+85//pOtqbRvhOA5CyO8PejyiZVmWZXk8Hr8/UONWHvvQENq2+fdHH46Jiatz8rCLzrtmz3KHXNf5VLnf1+8PVv1xGQFVjaSnD5s8eYKmNWpq6TghNNbvD5rmCV+q9heEkLp26uRGKLdBiNI0LRQKIYQwtn0+Xw1ntLoPhH0+b6tWl1mWxbJsaenRkBSuoSrOR2iajsiV9977x4kTJkhSZe2SWUKIbduO41AU5eLGtnHtmk6GYcKydPddd029dmpYqqzzjBFCSiScNXz4TTNujETC1ctZaqDWribuTWBZbv68v/PHWCvQmADSNK1L167Dhg2p0TJWU/tqaufOndPSh2oNTP+4qjokhUtLj7Isa1lWq1aX+Xze6r06JxRTQsi0anWZOxne/TWGqefdPLZlLV78+rhx4ySp0p1oXqf+qP2mEEKaph3HkaTKW26++dlnn4qccmkrhJSmKs8889SQIUNCoQqGYU59r91HRVUjzzz95G969FJVrfFJOcchFEVPmTLpFAw4RVHYtq4Zf3UwmFBDUTUEgBiGdlUJTdMAkFatLoPwBKfzBAABSCUnJ4NjNbba/v37KYqpR/xACG3bYhj6g2XvPfjgA46Dw+GQ4zg0TSOEKIqCtYSiKIQQTSOMcTgcYhj66aeefG3hy6ZpgFNmJNzNRYLAffTRsrFjx0pSpa7r7qVcDXf84pT77rIcNgz9n/987q677nAck+d5mmYQQnQtOdm50ieRMz9jhChdi1w1PLNNm3b6SZba2LYtCJ5Jk67BdoMPriQEUBSzf//+Koo8OTkZQKpuALkTRjp1SnUja0Lwrl2FAKLTNGmfvaK2LMu2rSeeeCI3d/W0adN4nguHQ7IsKYpimmZ1Hsg0TUVRZFkKhyWv13vzTTM2rF/7f/ffryiKO0jgtO9lGIbP6/3ow2XPP/+v5OR27qUiEVnTNMMwVFWTZTkcDkUi8qCBA79eteKPf/xjZWUlRSGHENu2QqGKcDjk/pGkykgkXFZWVic9raqqbdsVFWVVrw+HQ5WVFbZtnTkl61YItWjZeuzYmhVCVWpS09QBA/r9tlevRqB/CHEARLt2FR4frwk7dUoFwKn+degT6D5spaR0YFneDVt+/PGn6qR1PWKIEBKWKq7sc8V77/1nZ37+mpzcDRs25ufvKi0tjUQUN2hkWdbr9bRo0aJb1y6DhwzKSE/rkJKKbf2sNi5QFOWGMHfdddfvf3ft6tXZOblrd+zYWV5ebhgmx7GJiYk9e/5m5Ijh6elpHMeFpQqapi3LTOmQfOcdd7Dcr9wdBNAhDsswfr/bsHsCIzVo0MA777id5wV8QrEONHQjJaWDZZ1po7HbeHrN+HELFy6qjdTjsxMmMQynKkpDU+VuUuvHH386RnyzfEpKBwdb1btpf122UjVgql/fwRWVlYZhDBjQLzfnm4YbMOUWs4qiQDMiAI6mRkIhKSyHTcMEEHIs6/f7AsGAIHgBgJapapru2p1zeC+MMcMwguheStM0zbYxTSNRFGlGAMCOyLIbCVbdCo731nkpTQ3XTqqIokChutO6pqHUiMNP/Tn9gcCKL78aO25CbfLdsqzYmNitW9c1zuIbtzo7LX34pk1bOI6LjYnZsnX9SQdMHaOC4uPbtWt76PBhjuNKSvYcOVJaI+6vX1UEANA03VE0CAFCKDY2mBAf5xYnVI25DEuVBABEUecTVCOEjl2KANfvcdltXdexokAIEUJV13dvha6XnSycrP2kKorqOJGTvfWZ3z1CCCGoZPduQnANCgMhSlH0kSOHt2nbXgpVNDRd7j5FR46UlpTscSfWtWvXtgZ6QI2KRIwdr8/TrVvXTZs3cRx39OjRouLi1q1bn/kDdG4wqtIplmWbxD4eg0AIgXu09aWQqy5VvfCvzpM42b+f8luco2qsihiq/u/33/1QOw/jxmhTp04mxGkEhpMQwrJcUXHx0aNHPR6PrqvdunXleI+uV9A0qtOJPvaJr7yyzzFeyza3bNlae7JrgxpdioIUVRUnwYZ7o6ozu7DiDwREUTxOeJLYuBY7fv7xk08/4/kTJlu4LFH37t2HDBnUOMXz7sznLVu22vaxdJALjBqwpmq6t47Vs2cPhjnW9L9927fR7rCGAzHGzqeffvbzz7/Ytk3TtG0733yzasrU34dCUo0xrhRFYWz9/vdTvb6Yxtl77HaEbd/27XEPkuvZs0ftmc90DQDput6pU2rbtm337dtH0+zPv+wIS6Hoqu+GeL5FUSws/GXixGtFUWzbto3f5wtJYTfvLQiCUyOaM/RWrZOmX3+doUcaJ8FC03RYCv38yw6aZnVdb9u2badOqbWXXtQ025ZlxcbF9+7V0zQNQRCLiop37NjZaLV5lxSAEM3n5Kx1KZadO3dt3rK1oKCA5/ka6AEAIEQbhn7/n+5t1fqkBGO9fzye53fs2FlUVCwIomkavXv1jI2Lr638qNquE4Ro0KCBABCGoQ1Dy8tbFx0U1BChg4PNb77JdjW7IAher1cQBDfLW/2VLMtIUuVVw6+6447bI3Jl49QquWOB8vLWGYbGMDQAZNCggcdHbZ4SQBRFYdsYOnSwIIiWZQEAc3JyG75o8tISd9Dz3r17tm7b7jYK1jlD2M0ch0KV3bt3f+PNfxNAGs2RcPGdk5MLALQsSxDEoUMH15k8qQNAuq517dK5S5cuqqrwvPjttz/s27+39jyRqJzP882w4qbNWysqygVBqB4VVkv/0ZZlSVLlkCFDVnz5WYsWiUZjLd1y+cN9+/d+++0PPC+qqtKlS5euXTrXmCJSN4CAm67zBIYMGYSxLQh86dHD2WvWslx0XmI9n9KyZcsxtmVZNgzDsiyMsW1jy7JUVZVlKRwOJSTEP/7Y31d+9cVll7VUlcYrTsLYYTkhe83a0qOHBYHH2B4yZJDgCdS59atODo0ixB45csQLL7zsap3cnNybZtwUHRdUjwZCN5Qbb5yemJCQn7/z0OHDshxx/VOe5xMS4rp07pKRMWz06FGtk9qpiuTWETQmugGAuTm5VT7xyJEjCLHrHDn/ay6sugajaVqSpL59Bx8+cgRCGBsbu2VzXuPkXy4dN8jr8wFAW6Yqy3IkEjEME0IgCGIwGPB4fQBQhq640GnMe+5mMEpLS/v1H1pRUUEIadmixdat6wOBQJ3raag6GSS3qCAzM900dVEUDx06sDo7h+M9OBqL1R9NF5YkKVRmGIYgCC1btmzfvl27du3i4+MAAGEpJIUqLMs6q3Ki+rFfjsPxntXZOYcOHRBF0TT1zMz0Fi1bn6x3kTrJ1wOE4GnTprrrkiCEn3/2BSE4qnzqUVxP2a2jNU3TMAzXGTr+n9AFUfYQAELw5599ASF0BzxMmzaVEHyyz1KHCat6RCzbHtB/aEFhIcuyNI02bcxL7ZRqNAqRFZULZVg5ni/YVTBg4FDbxqZppnbsuGlzHnPyVMRJw0LLsgKBuAkTx7s7V8NhadmyDxlGaLR+zag0vriDiJYt+zAcltytyxMmjg8E4k6RfaNOESlg25hwzdWCIJqmiRCzbNnysFRee/FzVJqNMAwTlsqXLVuOEGOapiCIE665+tTF16cCkKoqvXtfPmzYMEWRvV5vfn7+N6uzRdEbVULNVf2Ioveb1dn5+fler1dR5GHDhvXuffmpi69PvRmPIJq++eYbXKYUQLJo0ZsEkKgH1DwDQwAIIIsWvQmg2+4Cb775BkTTp55cflInusqVNk2rX7/BxSUlPM/btpW9emX//v0jEflSm2fY7NWP1+vbvHlzZtZImmZ0Xe+QnLxly3qWZU6dwjpNbsWyrGBM/O2332rbJsMwuq4teO55EF2C2TxVELXgued1XWMYxrbN22+/NRgTf9ritdNoIJeXrKiovPyK/pWVlTRNE+Js3rSua9eu9b3UIyoXTBzHEQRxx44d/QcMgZCybTsmJua7bzfHxsacNvdwGgS4exgua5V0w/Q/GIbGcZyqKq+++m+aiZaYNSsA0Qz/6qv/VlWF4zjD0G6Y/ofLWiWdSfHaaTQQOL4M9tChw337DQqHwwjRxHHWrFl1RZ8+WsM3R0alMdSP6Pl2+/aMjBGQojC2/X7/1i0bLrus5Zl045z++N1poO3ap8yYcYOuaxzHqpry1NMLaJqNVgg1AyGE0DT71NMLVE3hOFbXtRkzbmjXPkXTtDNJOZxeAx33hNjDhw/3uXKgLMsMw1iWseLLz9LS0iORcDQca+LBlz83N2f0mKsZhrMsy+fzbd+2sWXLlpZ1Rs2AZ2SAIIS6rrVrn3LX7FmGoTEMY5rWo3+ff7qJ3VG56AMvCAkhj/59vmlaDMMYhnbX7Fnt2qfounamzfxnooHA8VlDum706TNg3/79oiiGw9KSt9+87g/Xn9W0g6hcPGLbdiAY985/llw/fYbfH1BVtU1S0vbtm3ieO/N179SZQ9U0zZjYuLlzH7AsAwBA0/QjjzxWVlbKstFy6Sbp+rAsV1ZW+sgjj7nPv2UZc+c+EBMbd1ad7GcRQ9E0HQmHpk+fnp6eHg6HvF5fUXHhvHlPCKIvmh1rit6PIPrmzXuiqLjQ6/WFw6H09PTp06dHwqGzsidnasKq+1zr1q8bOWIMzTAAQF3Xvvl6xbBhabIsRb3pJoQeny+wdm3u8KtG87wAALEta+WqL4cMHnK2UdHZsTjueq9hwzJmzrw1EpEZhnEc54EHH6qxJSQqF7m4IwwfePAhx3EYholE5Jkzbx02LOMctAB1Du+tqeG5c/+S2jE1EpH9/sDWrVuefPJpjzdo1992hKg0oO9s2R5v8Mknn966dYvfH4hE5NSOqXPn/kVTz4WROTsTVs17j/3i88/HXzPR4/ER4hiG8dVXn2dmZkqhymhEdtFHXjHZ2dmjRo3jOA5CSlHkTz/5aOy4cec2tOpcEhE0TUuhirHjxt9yyy2yLDEMSwi44467S0tLa2z0jMpFJY7jcBxfWlp6xx13EwIYhpVl6ZZbbhk7bvw5jzw7Fw10nBaiFVUZOGBYcUmJz+cLhSqmTJ68bNn74XAo6g9dtL6z3x+cOnXaB8uXB4Oxsix3SE7euGmtR/RgbJ8bJ3yOqVAIoWWZcXHxCxe+jBCyLDMQCH6wfPmCBc/5T1mDHZULJZZl+QNxCxY898Hy5YFA0LJMhNDChS/HxcWfYdaiPgHketNhKZSWnvn4Y39TlAgAUBS9cx/6a3b218GY2Dr7qKNyAV2fYExsdvbXcx/6qyh6AYCKEnn8sb+lpWee57qWczRh1c2qx+ufPHnqxx9/HAzGKkqkRYsW6/JyWie10lQ1assuEssliOKB/QeHDE0/cuSIx+MNhSomTJiwfPkyJRI+z4KcegAQw7BSWBoyOKO4pNjnC4RCFQMHDli18kuaRpZlRQuGLrjjzDCMbeMRI8ds3LgpGIyVZalDcod169cE/AHLOt/JT+d7uhRFmaaRmJC45D9vCoJgGFowGLNx48bbb7+TZtgae86j0shCCAEA0gx7++13bty4MRiMMQxNEIQl/3kzMSGxxqrQCwOgY85QWOrXb+CiRa9pmoaxHQzGvPPuu/ff/4DPH4OxE8XQhUIPxo7PH3P//Q+88+67wWAMxramaYsWvdav38BwuH5ST2jOnAfP/yoURWlq5Io+/RgGrVy5kuN4luXy8tayLD18+MhTbL+KSoMar0Awbv78x+fPf8LnC0AIwmHp8ccfmzXrTilUVl98b/0AyMWQoauZWZlHS8vWr18vCCLDMCtXruRYJmv4VdHq6cYPuwLBuCfmz58792Gv14cQkqTQHbNmPfGPeRG5Pom683Wia+hMiqJYlhs/fuKKr74KBmNt245Ewm+/vfj662+oR9RH5QzQE79kyVvTp9/o9fppmg6FKkaPGvXppx+ZpnEmm7IuDIDAsfHHtOOQyZOvXbVqVTAYa5qm4zgLX3v5+unTw1IFoigQrYJtSMcHO44/ELvk7bdvm3kHRVEsy4ZCFSNGjFi+fClFQWzb9WsK6tmsUBSFbZtG6MPlS0eMGBEKVbAsS1HU9BtufGL+E/5AnB31qRvSa7ax4w/EPTH/iek33FgdPR8uX0ojVO/oqX8AgeML2BBCHy5fVoUhr9c/Z+7c+fMfDwTjCAHRhGtDuMyEANdrnjN3rtfrr4aeZQghy2qQFZn1bMKqxF1/jDGedNyW2bYVicj33nPP00//w7JM0zSjPHW93m2WYdj773/wuX/+0+v10TRTpXsQQqZpNNDdbigAAQAcjBmWwxhPnnztylWrAoEYx3FkWfrDdde9/MqLAs8rSiTqVteLy+zxeDVdv2PW7P+8847PF6AoSpIqR44YsXz5UoSQZRpUgz2rDRhaUwi5tuyD5UtHjx4tSZUQwkAg5j/vvDNq1Nh9+w8EgjHRvP15imVZgWDMvv0HRo0a+5933gkEYiCEklQ5evToD1z0WA2InoYFEACAopBlmYiCn3zy4Z13zgqHQxjjYDB2w4YNw4alZ69eE4xJcNc0R6FwDk4PxjgYk5C9es2wYekbNmwIBmPd5eh33jnrk08+RBS0LJOiGtZPqDci8aQ2EkKMMSHO1eOvZhl25cqVAECv11dRUfn+0qWiyKWlpQFATDO6z+XszBbHcR6Pd8FzC265ZWY4LPv9AV3XVTUy7/HH5j/xuKHrGONGuKUN6APViDAJIT5/7NKl791yy0xV1fx+v2maqhqZOnXKiy/8KyExUQpVNvJU9iYaq2OMA8GYo6Wls+/647JlH4iil2XZcDgsisKiRa9de+3v5HBFoy30bCQAVT03gWD8li0br79+RkHBrkAgBgAiSaHOnTu/+OLzWVlXKZEQxjganZ0i2kIIebzB1au/nj377p07dwYCQQCgJFWmpnZasuTNfv0GNjLj36hWg6ZpKVTWr++VeWvXTJw4UZIqLcsOBmMLC4tGjx73t0f+SlHIHwjYth0lG2srHtu2/YEARaG/PfLX0aPHFRYWBYOxlmVLUuXEiRPz1q7p1/fKxs8XNbbbQdN0OByOiQks/2DpU0/9w8F2OBz2+wMsyz3698cyMq7KyckNBONpmo4WxVbX3DRNB4LxOTm5GRlXPfr3x1iW8/sD4XDYwfZTT/1j+QdLY2IC4XC48WmRRjVh1SMIAIDPH5uTkz1z5h0FBbt8vgBCKBQKIUTdfdfsOXMfjI9PlMOV7lSQS9lmQQh9/piystL58/7x/AsvYuwEg0GMsSxLqamdXnvt5fT0TDlcAQC4IFHIhQHQry5RIFhWVvbwX//22qv/phDy+/2WZUYicseOHR955OHf/e5aRFHhcNjd43epRemEEL/fjx3nvfeWPvroY4WFhV6vj2HYcDjsYDzz9lsf+/vf4uPjJSl0AfnYCwkgcJyD5wXf5599+qf/+3NBwS6Px8eyrCzLtm2mDUt76KE5mVlZDjZlWaYo6lKAkbs81efzUYjNXr368cfn567NpWnW5/OZpqkocmpqp2efeWrc1eN1Tb7gGaELDKBqcWns0dIj8+b/45VXFpqmHgjEAAAkqZJhuPHjx953370DBgzCtq4oSjPWRq7W8Xg8iOY3bdqwYMFzn376hWUZVXeDZflZs26bO+fBhMQWUqjiYmA9LjyAjqsim2U5XvCtzV3z2OPzs7OzaZr1+byWZUciYUEQb5px46233fzbnj0JIHI47Jr85kEaVa369vn9EMD//vjjvxe+/sabizVN9Xr9DEPLcsS2zczMzIcfmjMsLUPXZNM0ELoo0ogXC4B+VUWBAMbO4rfefuKJp4qKCjlOEEXRVd2i6Bk9etQ9f7xr0KCBAEJVibhtQ01XIbnWimEY0eMFhGzYsPGf/3phxYqvVFVxTbmqqoahpaR0/Mtf/nzjDdMRoiRJuqjo1osIQFVeEUVRXl+gorz8xRdfeunlV0pLSzleFAXBhRHH8plZGTfddENWZmYgGGdbmqqqhACEmoxCcvslIASiKNKMIIXKV2dnv/HGW9mr1ximfgw6mmboamJi4p13zJo9+87YuLiILDmOc7HFpBcdgKoCNJZlBdG/u6Totdf+/cabi0tLj7jayLKsSCQMAOjWrfuUKZOmTJ7U/TfdAECGrhiGcTGbtipTxXEcx3sAwD//75cPln/4wQcf/vLLzwAAr9fPMIyrdRITW9w048aZM29tn5yiqWHTNC/O0peLFEBVFk0QBJbz7C4pevW1hUuWvHPw4AGEGJ/PRwiJRCIYWz5fYHhWxrirx2Skp7dt1wEAYhqqYRiO47hIurBgcpOA7ofhOI7lRADg3j3Fa3JyPv/sy29Wr5FlCSHG6/VCCGVZxthq1ar19ddfd/vM29onp5iGomnaxZwivHgBVBtGBw/se3/psoX/XrQzP999XlmWdVPQAIDWrZMyMtLT0oZmZqS3bdsGUixxDE3T3cRIY4KpCjQQQpqmBYGHFEccc+/efdlrcnJz89asyTlwYD8AQBS9PM+bpunq1M5dutx26y3Trp3aqnWbix86TQNA1WHE8zzHe0OVZatXr3nzzbdycnM1TaVp1uPxUBTlan4AQIsWLXv37pWRnjZ06OAuXboEgkEAECCWuxPZDZXhcQHgvA6IkCrAEPeyFEUxDMNxHIAMAFgKhfLz8/Py1q/Jyf3++x+OHDkMAHBtseM4iqLYtikIYnpa2owZN2RlZQRj4g090vjr4ps5gKrDiGEY0eNzsP3dd9998unnH330SX7+TkIwy/KiKLrrhTRNcc+pQ4cOPXp0u7LPFX379k3ukNwiMYHlBAAoALCDLcuy3XI2tyIdgGMZ3JOdXLUUL4QQuAEgQohhaAoxACAAHNPQjpQeLSku2bp167bt3/700y/FxcUusgXBw/M8IURVVdPUIURdunSeOPGaa8aPu/zyyylEq4psWVbTqmlpSgCq7opCCD0eD4U4SSrfsmXre+8tW7MmZ+/efQA4FEV7PB6apjHGqqratgkAoGk2MTEhOTk5JaVDz549OnZMSUpKatkiIRAI8DxPM9yJeeWT5XGru7GObRm6rkuSdPjI0f379xcWFv34409FRcUlJSWlpUer3lcURYSQbduKojiODQDVtm2bjIz03/1uar9+fQOBOAcbiqJU2dmmdRxND0B1kSgeANDhQwd++OG/K1d+nbduff7OnZqqAABYlud5HiHkOI5hGIZhEOLORIei6AkE/ImJiYFAoH37dizDpHbqSNM0x3IdO6bU+Y6FhUWGadi2XbCr0LSs3bv3SJJUWloqSWFVVVwFBiHiOI7jOIqiMMa6rpumDgAQRE+Xzp2HDhk8cuRVvXr9tuVlrQHAqqI0dSqrCQOoRmzMsiwvCADQqiLl5+/My1u/YeOm77//Yd++/e4RukfLsixCyLWGtm2bpoWxDUCNouyTHWfNlyFEsyxD07RrdzDGpmlWwZRl+TZtknr37jVo4IChQwd36dJZ9AQAsHVNM00TNAsyvckDqAaSCCE0TQuCQCEOAFx29GhBQeFPP/20ddv2n3/esWfP3oqKCtcjcb8+TbM0jRiGgRBWcXQnK2erOmyMMSHEsizbxrZtVjlPHCfExsa2a9e2e/eufa/s06NHj9TUjvEJCQAgBxuaptm27TrazaZyt/kAqLZ1gxAyDMPzPKQYAIChK2VlZfv3HygqKtm1q2D3nt0HDx46cOCgLMvl5RWO4+i6eobX53mRoqi4uFifz9e6datWrS5r3659p06pKSnJSUmt4+PjOd4DACCOpeu6ZVmuf9Msc8DNE0C1KBkCAECIYhiGZRlIMQBQADjEsWQ5oijK0aNlpmmWlOymKErX9YKCwjqvlpraked5x3GSk9uzLJuQEO/xeHw+b/ULmqZlWRbGDgDgOPfUnNsEmjmA6sRTFWfjmi2EKJpmIIQUYs7QB3KwRQixbQtjxzVn1bmlS6qx5NLqLK59uq6xM02ruutzWh/I/cH9+xJvZ7vUW9OrQyEq5yDRZtConJf8P600SJBXIK3/AAAAAElFTkSuQmCC';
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
  ];
  const norm = s => ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const answer = q => {
    const text = norm(q);
    let best = null, score = 0;
    for (const [keys, reply] of FAQ) {
      // cụm từ dài hơn được ưu tiên
      const s = Math.max(0, ...keys.split('|').map(k => text.includes(` ${k} `) ? k.length : 0));
      if (s > score) { score = s; best = reply; }
    }
    if (Array.isArray(best)) return best[Math.floor(Math.random() * best.length)];
    return typeof best === 'function' ? best() : best; // null = không biết, không trả lời
  };
  document.body.insertAdjacentHTML('beforeend', `<style>
#jb-btn{position:fixed;right:16px;bottom:16px;z-index:8;width:52px;height:52px;border-radius:50%;border:0;background:#fff;color:#000;font-size:22px;cursor:pointer}
#jb-btn{justify-content:center;padding:0}
#jb{position:fixed;right:16px;bottom:80px;z-index:10;width:min(320px,calc(100vw - 32px));height:min(420px,70vh);display:flex;flex-direction:column;background:#0e0e10;color:#fff;border:1px solid #26262a;border-radius:18px;overflow:hidden}
#jb[hidden]{display:none}#jb header{padding:12px 16px;border-bottom:1px solid #26262a;font-weight:600}#jb-log{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
#jb-log div{margin:0;max-width:85%;padding:8px 12px;border-radius:14px;background:#1a1a1d;align-self:flex-start}#jb-log .me2{align-self:flex-end;background:#fff;color:#000}
#jb form{display:flex;gap:8px;padding:10px}#jb input{flex:1;min-width:0;margin:0;background:#1a1a1d;color:#fff;border:1px solid #26262a;border-radius:12px;padding:10px}
@media(max-width:700px){#jb-btn{bottom:76px}#jb{bottom:140px;height:min(380px,55vh)}}
#jb-btn img{width:100%;height:100%;border-radius:50%}#jb header{display:flex;gap:10px;align-items:center}#jb header img{width:32px;height:32px;border-radius:50%}
#jb-log .row2{display:flex;gap:8px;align-items:flex-end;background:none;padding:0;max-width:100%}#jb-log .row2 img{width:26px;height:26px;border-radius:50%;flex:none}
#jb-log>*{animation:jb-in .3s ease both}@keyframes jb-in{from{opacity:0;transform:translateY(8px)}}
#jb-log .dots{display:flex;gap:4px;padding:13px 14px}.dots span{width:6px;height:6px;border-radius:50%;background:#8d8d94;animation:jb-dot 1.2s infinite}.dots span:nth-child(2){animation-delay:.15s}.dots span:nth-child(3){animation-delay:.3s}
@keyframes jb-dot{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-4px);opacity:1}}
</style><button id="jb-btn" aria-label="Hỏi July"><img src="${AVA}" alt=""></button>
<div id="jb" hidden><header><img src="${AVA}" alt="">Hỏi July</header><div id="jb-log"></div><form><input placeholder="Nhập câu hỏi..." maxlength="200" aria-label="Câu hỏi"></form></div>`);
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
    logBox.append(node); logBox.scrollTop = logBox.scrollHeight;
    return node;
  };
  // bot "đang suy nghĩ": hiện 3 chấm, rồi thay bằng câu trả lời
  let readyAt = 0;
  const think = text => {
    const node = say('', false), bubble = node.lastChild;
    bubble.className = 'dots';
    bubble.setAttribute('aria-label', 'July đang suy nghĩ');
    bubble.append(...[1, 2, 3].map(() => document.createElement('span')));
    logBox.scrollTop = logBox.scrollHeight;
    // câu dài nghĩ lâu hơn một chút; trả lời theo đúng thứ tự hỏi
    const wait = 700 + Math.min(text.length * 12, 1300) + Math.random() * 500;
    readyAt = Math.max(Date.now() + wait, readyAt + 300);
    setTimeout(() => {
      bubble.className = '';
      bubble.removeAttribute('aria-label');
      bubble.textContent = text;
      logBox.scrollTop = logBox.scrollHeight;
    }, readyAt - Date.now());
  };
  document.getElementById('jb-btn').onclick = () => { box.hidden = !box.hidden; if (!box.hidden) input.focus(); };
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    say(q, true); input.value = '';
    const a = answer(q);
    if (a) think(a);
  };
})();
