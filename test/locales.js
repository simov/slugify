var t = require('assert')
var slugify = require('../')


describe('locale', () => {
  it('bg - bulgarian', () => {
    var alphabet =
      'А а, Б б, В в, Г г, Д д, Е е, Ж ж, З з, И и, Й й, ' +
      'К к, Л л, М м, Н н, О о, П п, Р р, С с, Т т, У у, ' +
      'Ф ф, Х х, Ц ц, Ч ч, Ш ш, Щ щ, Ъ ъ, ѝ ь, Ю ю, Я я'

    t.equal(slugify(alphabet),
      'A-a-B-b-V-v-G-g-D-d-E-e-Zh-zh-Z-z-I-i-J-j-K-k-L-l-M-m-N-n-O-o-P-p-R-r-S-s-T-t-U-u-F-f-H-h-C-c-Ch-ch-Sh-sh-Sh-sh-U-u-u-Yu-yu-Ya-ya'
    )
  })

  it('sr-c - serbian cyrillic', () => {
    var alphabet =
      'А а, Б б, В в, Г г, Д д, Ђ ђ, Е е, Ж ж, З з, И и, ' +
      'Ј ј, К к, Л л, Љ љ, М м, Н н, Њ њ, О о, П п, Р р, ' +
      'С с, Т т, Ћ ћ, У у, Ф ф, Х х, Ц ц, Ч ч, Џ џ, Ш ш'

    t.equal(slugify(alphabet),
      'A-a-B-b-V-v-G-g-D-d-DJ-dj-E-e-Zh-zh-Z-z-I-i-J-j-K-k-L-l-LJ-lj-M-m-N-n-NJ-nj-O-o-P-p-R-r-S-s-T-t-C-c-U-u-F-f-H-h-C-c-Ch-ch-DZ-dz-Sh-sh'
    )
  })

  it('sr-l - serbian latin', () => {
    var alphabet =
      'A a, B b, V v, G g, D d, Đ đ, E e, Ž ž, Z z, I i, ' +
      'J j, K k, L l, Lj lj, M m, N n, Nj nj, O o, P p, R r, ' +
      'S s, T t, Ć ć, U u, F f, H h, C c, Č č, Dž dž, Š š'

    t.equal(slugify(alphabet),
      'A-a-B-b-V-v-G-g-D-d-DJ-dj-E-e-Z-z-Z-z-I-i-J-j-K-k-L-l-Lj-lj-M-m-N-n-Nj-nj-O-o-P-p-R-r-S-s-T-t-C-c-U-u-F-f-H-h-C-c-C-c-Dz-dz-S-s'
    )
  })

  it('tr - turkish', () => {
    var alphabet =
      'A a, B b, C c, Ç ç, D d, E e, F f, G g, Ğ ğ, H h, ' +
      'I ı, İ i, J j, K k, L l, M m, N n, O o, Ö ö, P p, ' +
      'R r, S s, Ş ş, T t, U u, Ü ü, V v, Y y, Z z'

    t.equal(slugify(alphabet),
      'A-a-B-b-C-c-C-c-D-d-E-e-F-f-G-g-G-g-H-h-I-i-I-i-J-j-K-k-L-l-M-m-N-n-O-o-O-o-P-p-R-r-S-s-S-s-T-t-U-u-U-u-V-v-Y-y-Z-z'
    )
  })

  it('ka - georgian', () => {
    var alphabet =
      'ა, ბ, გ, დ, ე, ვ, ზ, თ, ი, კ, ლ, ' +
      'მ, ნ, ო, პ, ჟ, რ, ს, ტ, უ, ფ, ქ, ' +
      'ღ, ყ, შ, ჩ, ც, ძ, წ, ჭ, ხ, ჯ, ჰ'
    var mtavruli =
      'Ა, Ბ, Გ, Დ, Ე, Ვ, Ზ, Თ, Ი, Კ, Ლ, ' +
      'Მ, Ნ, Ო, Პ, Ჟ, Რ, Ს, Ტ, Უ, Ფ, Ქ, ' +
      'Ღ, Ყ, Შ, Ჩ, Ც, Ძ, Წ, Ჭ, Ხ, Ჯ, Ჰ'
    var expected = 'a-b-g-d-e-v-z-t-i-k-l-m-n-o-p-zh-r-s-t-u-f-k-gh-q-sh-ch-ts-dz-ts-ch-kh-j-h'

    t.equal(slugify(alphabet), expected)
    t.equal(slugify(mtavruli), expected.toUpperCase())
    t.equal(slugify(mtavruli, {lower: true}), expected)
  })

  it('ka - georgian mtavruli', () => {
    var text = 'ᲨᲐᲕᲘ ᲖᲦᲕᲐ'

    t.equal(slugify(text), 'SHAVI-ZGHVA')
    t.equal(slugify(text, {lower: true}), 'shavi-zghva')
    t.equal(slugify('Თბილისი'), 'Tbilisi')
  })

  it('kk - kazakh cyrillic', () => {
    var alphabet =
      'Ә ә, Ғ ғ, Қ қ, Ң ң, Ү ү, Ұ ұ, Һ һ, Ө ө'

    t.equal(slugify(alphabet), 'AE-ae-GH-gh-KH-kh-NG-ng-UE-ue-U-u-H-h-OE-oe')
  })

  it('vi - vietnamese', () => {
    var alphabet =
      'Đ đ'

    t.equal(slugify(alphabet),
      'DJ-dj'
    )

    t.equal(slugify(alphabet, {locale: 'vi'}),
      'D-d'
    )
  })

  it('de - german', () => {
    var alphabet =
      'Ä ä Ö ö Ü ü'

    t.equal(slugify(alphabet),
      'A-a-O-o-U-u'
    )

    t.equal(slugify(alphabet, {locale: 'de'}),
      'AE-ae-OE-oe-UE-ue'
    )
  })

  it('es - spanish', () => {
    var alphabet =
      '% & < > | ¢ £ ¤ ₣ ∑ ∞ ♥'

    t.equal(slugify(alphabet),
      'percent-and-less-greater-or-cent-pound-currency-french-franc-sum-infinity-love'
    )

    t.equal(slugify(alphabet, {locale: 'es'}),
      'por-ciento-y-menor-que-mayor-que-o-centavos-libras-moneda-francos-suma-infinito-amor'
    )
  })

  it('fr - french', () => {
    var alphabet =
      '% & < > | ¢ £ ¤ ₣ ∑ ∞ ♥'

    t.equal(slugify(alphabet),
      'percent-and-less-greater-or-cent-pound-currency-french-franc-sum-infinity-love'
    )

    t.equal(slugify(alphabet, {locale: 'fr'}),
      'pourcent-et-plus-petit-plus-grand-ou-centime-livre-devise-franc-somme-infini-amour'
    )
  })

  it('pt - portuguese', () => {
    var alphabet =
      '% & < > | ¢ £ ∑ ∞ ♥'

    t.equal(slugify(alphabet),
      'percent-and-less-greater-or-cent-pound-sum-infinity-love'
    )

    t.equal(slugify(alphabet, {locale: 'pt'}),
      'porcento-e-menor-maior-ou-centavo-libra-soma-infinito-amor'
    )
  })

  it('nb - Norwegian', () => {
    var alphabet =
      '& Å Æ Ø å æ ø'

    t.equal(slugify(alphabet),
      'and-A-AE-O-a-ae-o'
    )

    t.equal(slugify(alphabet, {locale: 'nb'}),
      'og-AA-AE-OE-aa-ae-oe'
    )
  })

  it('sv - Swedish', () => {
    var alphabet =
      '& Å Ä Ö å ä ö'

    t.equal(slugify(alphabet),
      'and-A-A-O-a-a-o'
    )

    t.equal(slugify(alphabet, {locale: 'sv'}),
      'och-AA-AE-OE-aa-ae-oe'
    )
  })
})
