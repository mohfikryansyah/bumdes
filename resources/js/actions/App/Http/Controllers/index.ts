import PostController from './PostController'
import NasabahController from './NasabahController'
import PinjamanController from './PinjamanController'
import PengaturanPembayaranController from './PengaturanPembayaranController'
import AkunBankController from './AkunBankController'
import PengaturanAplikasiController from './PengaturanAplikasiController'
import Settings from './Settings'
import Api from './Api'
const Controllers = {
    PostController: Object.assign(PostController, PostController),
NasabahController: Object.assign(NasabahController, NasabahController),
PinjamanController: Object.assign(PinjamanController, PinjamanController),
PengaturanPembayaranController: Object.assign(PengaturanPembayaranController, PengaturanPembayaranController),
AkunBankController: Object.assign(AkunBankController, AkunBankController),
PengaturanAplikasiController: Object.assign(PengaturanAplikasiController, PengaturanAplikasiController),
Settings: Object.assign(Settings, Settings),
Api: Object.assign(Api, Api),
}

export default Controllers