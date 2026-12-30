(() => {
  const AVA = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCACgAKADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5msYhLJz97BH49a6i0cKpDKCCorB06PZIz443it8xFUU84Axn2rYiw0RBmOOgOR6irECupBVsj06023yZQjBSx4B9avC1ZSJIzgnt2pNmkYly1tUnAQjBIyD2q0+kTFCY1JPde4p2kpmQCU7PQ9xXSwBlA81BIBwHXg1yzk0dMIJnA32myLkqCCOxHINZMwK5SVCADzxxXqlzaWl2GQ7Vl7B/lJrk9d0V4TkoSvqOoqY1n1KlR7HGSBowcZZO3PIqjcgZ5+ox3/8Ar1sX1nJbqWUGRD1wOlZNwhZCyHcp7GtozuYSg1uUpiHJV+CarMp3FGI39jjhqtTAFfUdj6VVkyfkYfMOh9au5Fiq6nPAwaY6k5I7dasH5+nDjrUJyD0zj9KYWI8kd8U8ODww/GkdQRkcVH8wODUBsSZwaeG4/kaiBBp647/pQMdzn370Hgg+lC+n5Up96AOw0218xCvTD9a6Y2D+TkLnbjPuMVFoVmGmQY+84U/lXew6YrQwMVAV1H59KidWxrCldHAvYFCr4Owngn9K0bJd6+TKNrdia6aPSgzvYzouGyoHvjK4Pv0/Csie1e1neFlJMZ2kEc460nUuV7OwtrbLJiPO1sfrWlbDUrQblCzqOqsOo96zIrgW8iyPkx8Bj6ehrpNOmjkUMjg49DyKxmzaMUzPfXLB8xXsD247q6ZUfQ9qkVrGVMw3gCN0BOVP510RsLa7jAmiTJGQSMg1lX/guyk3NEjwk/xQn+hrG6OhRZzWsaFJIWeAIrnoOgf+Yz7iuE1TT5bWViYTExOCrD5W+h9a9Im8Iajb82eqXAA6gE/44rI1HQ9bnRkkuUm7YljHP6A1cJ26mc6d+h5jdQGMl06HqDVCUdjyO1dfrGg6nbOWmhG1hjjua5e7heNtrAgg4x3FdMZpnHKDW5SJJ+YdR3pCwbqKfIpB3Y69feoiMcqTitDIRlPbFMKt/FgAdqkJyOQDTSMdM0AR7QDlAfxpc04c/wARH4UhGaAHg5FKMimISpw3Q0/v04pNjPbdBgAukOOkqt+ANejw2yC2RSOBuArg9BwX3D+JWH4j/wDVXpVkVe2jfgqdrj6EVxTlqejSjoZ17YmRQeRKnyFh6jlTWZrVmNRskv4Yv9Jh4lQfeIB5A9x1HqK6iRGQoSeG/dvn1Byh/p+NULpfsGqpMB+4uBtYH17Z/l+VTc0cTh7rTxcR7V25ZfkcdHHoR/ntWfpklzaysq7opYztdWPHsQa7S9s/st1LGke5H/eqvXK9/wAv5H2rP1nT9hi1O2BliUYfnkD0Pr9armI5C1o+uRCTyb1DDJjO4j5W98f4ZrqLSWGaMSQSKV7gHIrkoYEmtk2L5kDDIxg4+oNLHpzxy/aLSQxk8fuyVDfh61Joro7NrZHGXAB7kGoLrSIp1wVVuPT+tY1tqerQIP38MoHGJ06fiMfqKZd+Kru3X95p8R945gR+GcUlEfMkVNf0xY4jBPEXQjgnn9exrybxnoKgvKnBI/P0Nei33ig3bFJIplB9OR/M1i3tv9tLFVk2t2YYq4tozmlJWPFJhJBIVcHjqDUbEA7lOK7Txdoc0UT3Hlfc5Jx1HrXGlWHIyMfpXVGV1c4ZwcXYaxB5x+VR4GMg0oJzg4NI3B9Ku5lYTB60q89cUmfrSZ9RRcLDyMjFLF1+bPpSAZ5Bwwpy5zg9exqWUke3+FrgM8TA5XKsPoa9Q0PmzMJ/5ZM0R+mcr+hFeL+BrnfBEvcZjx9ORXr/AIdnDXUQz8tzCOf9peP5EVxzWp6FF6G+tuk0bRycK4wf8/56VQurQX1lLY3AxKmcEdTjuP8APetmFPlIGMj5v8aiv41S4S4U4BwT/LP8qzOixzVkZLu1a3nH+nWTDkd/Qj2Yfzp5tlSNpoB+5lXMseOG/wBoDs3r6j6VN4liktLiLWLVPuDZcKO6n/DqKW2uVkz5ZUhh5ijPX1/x/E1VxWOTnY6Nd748mxlO7IP+qJ7/AO76+lav2iJl3g7Gxk7eh96frcCvA7xgCM5JU/wnvXCXt9LpjfZgzeST8h7xn0+lC1E9Da1vX/ILRyBG7Bhz+lctLeT38+IjuYngLxSPuvGBc5z37Guj8M6PAJVdlw471V7Gbi5C+HPCtzcYmnG0nspxXaW+hW1vCoMYyOpI5qZNU07RrRZLlx6KByWPoBXK+LvHkkKMqBLfI4TG+THqQOF/Gp1k9DRctNaj/FumW89q33C6g4DDg+qn2NeAa7ZpZ6hLBGflzmMnrj0P8q6fW/GBunfdJLIxJG52LD8uAKxr+yubuP7SiM54OQmBzW9OLjuctWcanwnNSJn7wwab0GD0rfXR5JrH7QoJHr6H0PpWPcQtE2G6etbJpnM4NFUjB70hBFTbc+tIQRkH9aZIxSc/WpBmowvPTFSDmgR3Xgu7MN5s3cFgRn/P1r2jQ5iLKKVPvW0wYf7rD/P5V86W109rMJIuGVgRXu3gu9ivdIhl3EJcJ5L/AOyT90/nx+Nc9VdTsw8uh6bBcKQkgONwyP8ACmXEyMCjcjkgeoPUVzdprEMViBNLh4+G+o4P68/jVSTxLbSY2P8AMvvXPZnXzI6UyCW3aKTDjGxwf4h/+quUQPpt4YM/KG3QMfT+6f5fiDT49bjMokDcHgj+RqXUHhu4M54bncOx9aLDH3sylPOTOxhlx7ev4f56VxWv2SysSRlTwCP0rdsJ5BI9jL1ydvPfuP6imzWRJKY4/hprQW5yunQNFP5TrlT0966eJhBAWRiAoyD6VCmnFX+YZ5/KtKOxkmTZjPH5029ASscfrl7eyahDaI2b2fGW6+Up6AenHJ965H4meGNT0S8hkZ5pbW4iUrMScFx1BPrnmu/0/wAPaxqHi+6uYbVwkEgUSSKQpHfBr0l7FJdPFtqJtpUAwysNw/LvWsJqCMK2GnUeh8xeC/COqeIrtooIn2If31wR8iA+p7n26mvc18K2GlaMmn+UD8gUK33unVveuoE9hp9rHa6dbKnl52YQKq59FHA+vWl07Tp7248yRTg9S3U1FSo5G9DDKmtTyp/Dr6Zc/aWA+y3J8qYH7schPB9gf0JrmPG3hVIGae0Qop/1kTD7je3sf89a+k9S0C1ktmiliDwzJ5cikcH0Nef6tpLIj6dMC0sK7I2b/lrH2z7jp+tTGo1qayw8WrHzbc2rwSFHUqR2Iqu4PevTvFnhpGUyRKVkTgg9D6V5/qNlJbv907ehB7H0rqhNSPMq0XBmftzSj0p2MHI/KmkFTWhzlqUjYp9ByPavQ/AOueT4dltHf94jFVOedp5B/A15zySykcjkVf0C+W1uQXOU6H6GpkroqMrM9Am1S5mlZJAzNI25hnHzYANW9Nsbx28xonG73rQ0HTYZmjumCu3DHB/z2r0W1s7C3tBcXTxxRY+ZmPFc0pHbCDerOIt7OdR8yMK0bR5IiEcnaavax4m0CB3hghnuWiQswRPm2+uOuPriua0/xz4V1C68n7TLZuTgfaYiq5+vb8ai0mr2NOeCdrnTCz+0YdM7x3HXHb8RXRWmnGeDMifMODx3qPRLT5FdcOjDIIOQR7V2Gm2iBQAOKyctTdI5R9IIPIq5ZWCgY2iuqurBdm7aKpGII3TFPmsWoJmRNp1wilYXYKeeKqjRpmbdJ5hH1NdVCy7eRV6FY2AzjpTvoWlY5rT9GVcEQ49z1rorHT1gUZAq9Gq8YAxUrKSMjGKhtlGfeIDHtxkYrlte06O7UOygyJnB9a665XvWRdRj5jjg9RSTsM811bRgxYsgbPGSOvsa868X+F1IeWGNuPvjvj+uK9yv4FJbj61zer2aMp4xnitoyZzVknoz5f1ewe0uChGO4PrVL7wIbrXqXxE0AeW0sSDC849K8wddkhU8rnp6V2QlzI8urDlY5icBh1BwahOd/wAnHepk/wBZtPIao5lIG5SeK0tqc99Dufhz4wXT5k07Um22zjYspP3Aeze2eh7fSug8SeJrsyFBO22N/LiIPAH9/wCvvXkq4OH4z0I969G+E/2DxBeNouqAm4jjLWhJ4YDqn4dR+NZTppe8b0qkn7lyLx54Uv7eGDUrET3VtNEPOdCSVbrlvY1P8NvAmoa5MbvUna103O6W4YfM+DyFz1J9a9x0TTILGyVZZVUAYKomD+vSkumlvpVtbSIpCp6Dpn1NYyr6WOung05XbNTwvBaqq2ljGUtohhQTk/U111jHsIFZfhjThZ2/I+Y9zW3FjfXJuz0ErF+SMPBWBfAI5FdPCu6A+9c5rUZVm4rVrQUSkJgBwas2lyCwBb9a528nZCQDzVNL+4glVyCBnvUtaFHo1tICo5qcyADArndH1FbiFWUg59DWxHJkc1miktBZ+lZt0BzV+Zs9KoXByCaHqJmNfDgmsHURlTxXQXffNYd+K2Rz1DiPFVqslu2RnivCvEtr9m1CQIMDqK+g/EG0wv8ASvEfG8Y+1FwOhxW9N6nFXV0cwpPmE/3SKlu0G7cvFRMNrHPU8CnyOWUDuK7DzitH9/GOD1q9oeo3Gja1Z6naEiW2lWVPfHUfiOPxqqEG/H+cU2U/N9Tmgadnc+2vDv2DxBolpqtvh4LqJZUwexHT8On4Vv2Wl28KfJGq/hXgn7LPjJfLm8H3soDIWnsMnqOroPp94fjX0TA25eleXUg4yse/h6iqQUkNEIRMADiqxkEcoJ6ZFaLAbcc1l3ycHFZ7M2Wp0VmcxYrK16IbCcDmnW96FgUlsErzWVrepfJy3Cj1rTmWwktbnP3Nvun3kcZqprgWK2JIHSq2teJrOzjZ5ZFQJyWJ4FcXqfjeHVXMdrHctEOC/l4B+meTTsF9TpPBertD4jjsWbMdwG2g9iK9XSIhQw7ivH/hro17fa8urXEDw28SlYFcfMc9WI7V7TEQI8HHAqJIexSlGOtULhgFIq9esBmsi5kyf5VmS5WKd2wweawdROMkmta8fAPeud1ebCtmtlqc8nc5rxHMBG1eN+K5RLdyL7GvRPFeohEcbq8tv3M95IfUGuimtTjqu6sYtwT5zY7Hikzzk8gVJPGVPPcVHgHHXmu1I88kAB24xn/61V5etWR909iKpynPI60NDL2hX11p2pQahYzNDc20qyRSL1Ug8Gvtf4Y+K7Xxb4VtdXh2pKw8u5iB/wBVKPvL9O49iK+ILTjkj2r0n4NeOH8GeI1+0uzaTebY7tRzs/uyAeo/lmsK8OaOm504St7OeuzPsHORVS4AckCktrmKe3SeGRZI5FDo6nIZSMgg+lBYE15jvfU9tSTM3VLe/Ft5lhC07jqidTXD+IrjXFASfTby2L9A8Z5/KvVrAgHip72COfHmKD6ZpoG0j5/vfDep6vEIpLOXDkHe/AHpxXWeG/AdrpUaJNGJH6lmHevSXtoYwihQOfSszWdSsrWYRS3Eauo5XuKr3mNR5tiWwgjtYgkagACrUlyqrg8Vz03iXR4ULPfR5HHGaw9V8d6HCjFbotgccVSjYmSmuh0uragsak7hWHFqSzOQGGK841Xxvc6tcG10e2lnJbBYD5UHqTVnRZb6GJnuZvnzyKpwOWU3c7q/nURk5rifEupLHGwDYz71LfapI0JIPauC8S3k0rEZNEY2M5z7GB4kv2mdgD3rmox8+T3Na88LSMc881RmTbMqjqXArpjoc0tzIu4yyAd8kVAASid9vykirkgUox6MrcfzFVmI3MFxhx+RrrRxoU5Klj3AqnIAWyKtOcRepYfzquVyfyxSYh9uDyuKuqxaDcvUdfpVKE4J7kDmpI7nY2zpUtXGmew/BP4qt4e8vw9r8rPpTH/Rrg8m2z2Pqmf++fpX0TDex3ESywyLJG4DKysCGB6EEV8ORBWj2k4OTg+1dZ4E+JOu+D2S1U/bdNzzbSN931KN/Cfbp7VzVqHNqjsoYrk92Wx9h2d2Fb5jV+41CGCzkuJHASNSxryfwb8TfDXiNUjgvVgumHNtcYSQH27N+Bra1+WS5sZbeG88tZBg965lHl0Z3xnGVne6G3nja7LkQzIqc4GMkVwGva1cRyyzSOzMeTk9a0bXwyWnzeaiNoAx5S4yPrUmo+FvD/zNPJcT47M3FWe7Sg5wvFaHE6adS8RXjRWIZ0VwHkIIT6e5+lbd/wCGdOsIi97M91IQDsHyoPbjmt6O/wBP0i0aCwjSFQMDb1ri9e1gS3W6V/kB3MM9KaCtThThebNNb2z0iwHlxRxO5yqqoGKbFdvJbZzy3JrlA9xq+pCQBigOFHYCuutrCXylXaRxQz56pPnloV5J2Zdg5rJ1S0dlLEV00enhPmbms7XmSOBieDikjBqxwt9thUnFYCnzL6Inpkt/n8qv6zcGR2A+7n86z7U4ugTzx/8AWraJDR//2Q==';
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
