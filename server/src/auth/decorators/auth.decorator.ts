import { applyDecorators, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../guards/jwt.guard'
// import { OnlyAdminGuard } from '../guards/admin.guard'

export type TypeRole = 'engineer' | 'manager' | 'admin' | undefined

export const Auth = (role: TypeRole = 'engineer') => {
  return applyDecorators(
    role === 'admin'
      ? // ? UseGuards(JwtAuthGuard, OnlyAdminGuard)
        UseGuards(JwtAuthGuard)
      : UseGuards(JwtAuthGuard),
  )
}
